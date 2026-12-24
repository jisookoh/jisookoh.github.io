import { createHash } from 'node:crypto';

import { createLockOwnerToken } from '../lock/distributed-lock';
import type { DistributedLock } from '../lock/distributed-lock';
import type { AuthRequestMetadata } from '../auth/auth.types';
import {
  emitApiServerObservation,
  type ApiServerObservationListener,
  type RefreshObservationOutcome,
  type RefreshWaitObservationOutcome,
} from '../observability/api-server-observability';
import {
  SessionLockOwnershipLostError,
  SessionVersionConflictError,
  supportsAtomicRefreshSessionMutation,
  type SessionVault,
  type TokenSession,
  type TokenSet,
  validateSessionId,
} from '../session/session.types';

export interface TokenRefresher {
  /** Implementations must propagate the signal to their underlying I/O. */
  refresh(tokens: TokenSet, signal: AbortSignal, metadata?: AuthRequestMetadata): Promise<TokenSet>;
}

export type RefreshFailureKind = 'terminal' | 'transient';
export type RefreshErrorClassifier = (error: unknown) => RefreshFailureKind;

export interface RefreshCoordinator {
  refresh(
    sessionId: string,
    observedVersion: number,
    metadata?: AuthRequestMetadata,
  ): Promise<TokenSession>;
  /** 같은 session/version에서 이미 시작된 refresh만 기다리고, 없으면 null을 반환한다. */
  waitForInFlight(sessionId: string, observedVersion: number): Promise<TokenSession | null>;
}

export interface SessionRefreshCoordinatorOptions {
  readonly vault: SessionVault;
  readonly refresher: TokenRefresher;
  readonly lock: DistributedLock;
  /** Defaults to transient, which is the safe choice when the backend contract is ambiguous. */
  readonly classifyRefreshError?: RefreshErrorClassifier;
  readonly lockTtlMs?: number;
  readonly refreshTimeoutMs?: number;
  readonly waitTimeoutMs?: number;
  readonly pollIntervalMs?: number;
  readonly now?: () => number;
  readonly wait?: (milliseconds: number) => Promise<void>;
  /** Receives privacy-safe aggregate events; listener failures are ignored. */
  readonly observe?: ApiServerObservationListener;
}

export class SessionExpiredError extends Error {
  readonly code = 'SESSION_EXPIRED';

  constructor(options?: ErrorOptions) {
    super('로그인이 만료되었습니다. 다시 로그인해 주세요.', options);
    this.name = 'SessionExpiredError';
  }
}

export class RefreshTemporarilyUnavailableError extends Error {
  readonly code = 'REFRESH_TEMPORARILY_UNAVAILABLE';

  constructor(message = '인증 서버에 일시적으로 연결할 수 없습니다.', options?: ErrorOptions) {
    super(message, options);
    this.name = 'RefreshTemporarilyUnavailableError';
  }
}

const DEFAULT_LOCK_TTL_MS = 15_000;
const DEFAULT_WAIT_TIMEOUT_MS = 20_000;
const DEFAULT_POLL_INTERVAL_MS = 25;

export class SessionRefreshCoordinator implements RefreshCoordinator {
  readonly #vault: SessionVault;
  readonly #refresher: TokenRefresher;
  readonly #lock: DistributedLock;
  readonly #classifyRefreshError: RefreshErrorClassifier;
  readonly #lockTtlMs: number;
  readonly #waitTimeoutMs: number;
  readonly #refreshTimeoutMs: number;
  readonly #pollIntervalMs: number;
  readonly #now: () => number;
  readonly #wait: (milliseconds: number) => Promise<void>;
  readonly #observe: ApiServerObservationListener | undefined;
  readonly #inFlight = new Map<string, Promise<TokenSession>>();

  constructor(options: SessionRefreshCoordinatorOptions) {
    this.#vault = options.vault;
    this.#refresher = options.refresher;
    this.#lock = options.lock;
    this.#classifyRefreshError = options.classifyRefreshError ?? (() => 'transient');
    this.#lockTtlMs = options.lockTtlMs ?? DEFAULT_LOCK_TTL_MS;
    this.#waitTimeoutMs = options.waitTimeoutMs ?? DEFAULT_WAIT_TIMEOUT_MS;
    this.#refreshTimeoutMs = options.refreshTimeoutMs ?? 10_000;
    this.#pollIntervalMs = options.pollIntervalMs ?? DEFAULT_POLL_INTERVAL_MS;
    this.#now = options.now ?? Date.now;
    this.#wait = options.wait ?? defaultWait;
    this.#observe = options.observe;

    validatePositiveInteger(this.#lockTtlMs, 'lockTtlMs');
    validatePositiveInteger(this.#waitTimeoutMs, 'waitTimeoutMs');
    validatePositiveInteger(this.#refreshTimeoutMs, 'refreshTimeoutMs');
    validatePositiveInteger(this.#pollIntervalMs, 'pollIntervalMs');
    if (this.#refreshTimeoutMs >= this.#lockTtlMs) {
      throw new TypeError('refreshTimeoutMs는 lockTtlMs보다 작아야 합니다.');
    }
  }

  refresh(
    sessionId: string,
    observedVersion: number,
    metadata?: AuthRequestMetadata,
  ): Promise<TokenSession> {
    validateSessionId(sessionId);
    if (!Number.isSafeInteger(observedVersion) || observedVersion < 1) {
      return Promise.reject(new TypeError('observedVersion은 1 이상의 정수여야 합니다.'));
    }

    const singleFlightKey = `${sessionId}:${observedVersion}`;
    const running = this.#inFlight.get(singleFlightKey);
    if (running !== undefined) {
      return running;
    }

    const promise = this.#refreshWithDistributedLock(sessionId, observedVersion, metadata).finally(
      () => {
        if (this.#inFlight.get(singleFlightKey) === promise) {
          this.#inFlight.delete(singleFlightKey);
        }
      },
    );
    this.#inFlight.set(singleFlightKey, promise);
    return promise;
  }

  async waitForInFlight(sessionId: string, observedVersion: number): Promise<TokenSession | null> {
    const startedAt = Date.now();
    try {
      const result = await this.#waitForInFlight(sessionId, observedVersion);
      this.#observeRefreshWait(result === null ? 'not_active' : 'session_updated', startedAt);
      return result;
    } catch (error: unknown) {
      this.#observeRefreshWait(
        error instanceof SessionExpiredError ? 'session_expired' : 'failed',
        startedAt,
      );
      throw error;
    }
  }

  async #waitForInFlight(sessionId: string, observedVersion: number): Promise<TokenSession | null> {
    validateSessionId(sessionId);
    if (!Number.isSafeInteger(observedVersion) || observedVersion < 1) {
      throw new TypeError('observedVersion은 1 이상의 정수여야 합니다.');
    }

    const singleFlightKey = `${sessionId}:${observedVersion}`;
    const local = this.#inFlight.get(singleFlightKey);
    if (local !== undefined) {
      return local;
    }

    const lockKey = refreshLockKey(sessionId, observedVersion);
    if (!(await this.#lock.isHeld(lockKey))) {
      const current = await this.#readUsableSession(sessionId);
      return current.version === observedVersion ? null : current;
    }

    const deadline = this.#now() + this.#waitTimeoutMs;
    while (this.#now() < deadline) {
      const running = this.#inFlight.get(singleFlightKey);
      if (running !== undefined) {
        return running;
      }

      await this.#wait(this.#pollIntervalMs);
      const current = await this.#readUsableSession(sessionId);
      if (current.version !== observedVersion) {
        return current;
      }
      if (!(await this.#lock.isHeld(lockKey))) {
        const latest = await this.#readUsableSession(sessionId);
        if (latest.version !== observedVersion) {
          return latest;
        }
        throw new RefreshTemporarilyUnavailableError(
          '다른 인스턴스의 인증 갱신이 완료되지 않았습니다.',
        );
      }
    }

    throw new RefreshTemporarilyUnavailableError('인증 갱신 대기 시간을 초과했습니다.');
  }

  async #refreshWithDistributedLock(
    sessionId: string,
    observedVersion: number,
    metadata: AuthRequestMetadata | undefined,
  ): Promise<TokenSession> {
    const initial = await this.#readUsableSession(sessionId);
    if (initial.version !== observedVersion) {
      return initial;
    }

    const lockKey = refreshLockKey(sessionId, observedVersion);
    const owner = createLockOwnerToken();
    const deadline = this.#now() + this.#waitTimeoutMs;

    while (this.#now() < deadline) {
      const acquired = await this.#lock.acquire(lockKey, owner, this.#lockTtlMs);
      if (acquired) {
        const lease = startLockLease({
          lock: this.#lock,
          key: lockKey,
          owner,
          ttlMs: this.#lockTtlMs,
        });
        try {
          return await this.#refreshWhileLocked(
            sessionId,
            observedVersion,
            lockKey,
            owner,
            lease,
            metadata,
          );
        } finally {
          lease.stop();
          // Ownership is checked atomically by the implementation. A stale owner
          // therefore cannot release a lock acquired later by another process.
          await this.#lock.release(lockKey, owner).catch(() => false);
        }
      }

      await this.#wait(this.#pollIntervalMs);
      const current = await this.#readUsableSession(sessionId);
      if (current.version !== observedVersion) {
        return current;
      }
    }

    throw new RefreshTemporarilyUnavailableError('인증 갱신 대기 시간을 초과했습니다.');
  }

  async #refreshWhileLocked(
    sessionId: string,
    observedVersion: number,
    lockKey: string,
    owner: string,
    lease: LockLease,
    metadata: AuthRequestMetadata | undefined,
  ): Promise<TokenSession> {
    const current = await this.#readUsableSession(sessionId);
    if (current.version !== observedVersion) {
      return current;
    }

    const refreshStartedAt = Date.now();
    let tokens: TokenSet;
    try {
      tokens = await withAbortTimeout(
        (signal) => this.#refresher.refresh(current.tokens, signal, metadata),
        this.#refreshTimeoutMs,
        '인증 갱신 시간을 초과했습니다.',
      );
    } catch (error: unknown) {
      if (this.#classifyRefreshError(error) !== 'terminal') {
        this.#observeRefresh('transient_failure', refreshStartedAt);
        throw new RefreshTemporarilyUnavailableError(undefined, { cause: error });
      }

      let deleted: boolean;
      try {
        deleted = await this.#deleteTerminalSession(
          sessionId,
          current.version,
          lockKey,
          owner,
          lease,
        );
      } catch (mutationError: unknown) {
        this.#observeRefresh('transient_failure', refreshStartedAt);
        throw mutationError;
      }
      if (deleted) {
        this.#observeRefresh('terminal_failure', refreshStartedAt);
        throw new SessionExpiredError({ cause: error });
      }

      // A newer refresh/login won the race. Its session must not be removed or
      // replaced by this stale failure.
      this.#observeRefresh('terminal_failure', refreshStartedAt);
      return this.#readUsableSession(sessionId);
    }

    try {
      const updated = await this.#replaceTokens(
        sessionId,
        current.version,
        tokens,
        lockKey,
        owner,
        lease,
      );
      this.#observeRefresh('success', refreshStartedAt);
      return updated;
    } catch (error: unknown) {
      if (error instanceof SessionLockOwnershipLostError) {
        this.#observeRefresh('transient_failure', refreshStartedAt);
        throw new RefreshTemporarilyUnavailableError(undefined, { cause: error });
      }
      if (!(error instanceof SessionVersionConflictError)) {
        this.#observeRefresh('transient_failure', refreshStartedAt);
        throw error;
      }
      this.#observeRefresh('success', refreshStartedAt);
      return this.#readUsableSession(sessionId);
    }
  }

  async #replaceTokens(
    sessionId: string,
    expectedVersion: number,
    tokens: TokenSet,
    lockKey: string,
    owner: string,
    lease: LockLease,
  ): Promise<TokenSession> {
    if (supportsAtomicRefreshSessionMutation(this.#vault)) {
      return this.#vault.replaceTokensIfRefreshLockOwned(sessionId, expectedVersion, owner, tokens);
    }

    await this.#assertFallbackLockOwnership(lockKey, owner, lease);
    return this.#vault.replaceTokens(sessionId, expectedVersion, tokens);
  }

  async #deleteTerminalSession(
    sessionId: string,
    expectedVersion: number,
    lockKey: string,
    owner: string,
    lease: LockLease,
  ): Promise<boolean> {
    try {
      if (supportsAtomicRefreshSessionMutation(this.#vault)) {
        return await this.#vault.deleteIfVersionAndRefreshLockOwned(
          sessionId,
          expectedVersion,
          owner,
        );
      }

      await this.#assertFallbackLockOwnership(lockKey, owner, lease);
      return this.#vault.deleteIfVersion(sessionId, expectedVersion);
    } catch (error: unknown) {
      if (error instanceof SessionLockOwnershipLostError) {
        throw new RefreshTemporarilyUnavailableError(undefined, { cause: error });
      }
      throw error;
    }
  }

  async #assertFallbackLockOwnership(
    lockKey: string,
    owner: string,
    lease: LockLease,
  ): Promise<void> {
    if (!lease.owned() || !(await this.#lock.extend(lockKey, owner, this.#lockTtlMs))) {
      throw new RefreshTemporarilyUnavailableError('인증 갱신 lock 소유권을 유지하지 못했습니다.');
    }
  }

  async #readUsableSession(sessionId: string): Promise<TokenSession> {
    const session = await this.#vault.read(sessionId);
    if (session === null) {
      throw new SessionExpiredError();
    }
    return session;
  }

  #observeRefresh(outcome: RefreshObservationOutcome, startedAt: number): void {
    emitApiServerObservation(this.#observe, {
      name: 'refresh.completed',
      outcome,
      durationMs: elapsedMilliseconds(startedAt),
    });
  }

  #observeRefreshWait(outcome: RefreshWaitObservationOutcome, startedAt: number): void {
    emitApiServerObservation(this.#observe, {
      name: 'refresh.wait.completed',
      outcome,
      durationMs: elapsedMilliseconds(startedAt),
    });
  }
}

interface LockLease {
  readonly owned: () => boolean;
  readonly stop: () => void;
}

function startLockLease(options: {
  readonly lock: DistributedLock;
  readonly key: string;
  readonly owner: string;
  readonly ttlMs: number;
}): LockLease {
  let owned = true;
  let stopped = false;
  const intervalMs = Math.max(1, Math.floor(options.ttlMs / 3));
  const interval = setInterval(() => {
    if (stopped) {
      return;
    }
    void options.lock
      .extend(options.key, options.owner, options.ttlMs)
      .then((extended) => {
        if (!extended) {
          owned = false;
        }
      })
      .catch(() => {
        owned = false;
      });
  }, intervalMs);
  interval.unref?.();

  return {
    owned: () => owned,
    stop: () => {
      stopped = true;
      clearInterval(interval);
    },
  };
}

function validatePositiveInteger(value: number, name: string): void {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new TypeError(`${name}는 0보다 큰 정수여야 합니다.`);
  }
}

function refreshLockKey(sessionId: string, version: number): string {
  const digest = createHash('sha256').update(sessionId, 'utf8').digest('base64url');
  return `refresh:${digest}:${version}`;
}

function defaultWait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

function elapsedMilliseconds(startedAt: number): number {
  return Math.max(0, Date.now() - startedAt);
}

function withAbortTimeout<T>(
  operation: (signal: AbortSignal) => Promise<T>,
  milliseconds: number,
  message: string,
): Promise<T> {
  const controller = new AbortController();
  const timeoutMarker = Object.freeze({ kind: 'timeout' as const });
  const operationResult = Promise.resolve()
    .then(() => operation(controller.signal))
    .then(
      (value) => ({ kind: 'success' as const, value }),
      (error: unknown) => ({ kind: 'failure' as const, error }),
    );
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const timeoutResult = new Promise<typeof timeoutMarker>((resolve) => {
    timeout = setTimeout(() => {
      const error = new RefreshTemporarilyUnavailableError(message);
      controller.abort(error);
      resolve(timeoutMarker);
    }, milliseconds);
    timeout.unref?.();
  });

  return Promise.race([operationResult, timeoutResult]).then(async (result) => {
    if (timeout !== undefined) {
      clearTimeout(timeout);
    }

    if (result.kind === 'timeout') {
      // Fetch providers are required to honor the signal. Give their rejection
      // handler a bounded turn to settle before the distributed lock is
      // released; an invalid custom provider still cannot hold the lock forever.
      await Promise.race([operationResult.then(() => undefined), defaultWait(250)]);
      throw new RefreshTemporarilyUnavailableError(message);
    }
    if (result.kind === 'failure') {
      throw result.error;
    }
    return result.value;
  });
}
