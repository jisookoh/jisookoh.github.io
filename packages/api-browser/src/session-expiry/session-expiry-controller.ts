import type { ApiError } from '@repo/api-core';

const sessionExpiryErrorGenerations = new WeakMap<ApiError, number>();

export interface SessionExpiryContext {
  readonly error?: ApiError;
  readonly returnTo?: string;
}

export type SessionExpiryListener = (context: SessionExpiryContext) => void | Promise<void>;

/**
 * Deduplicates cache cleanup and redirect work for one expired-session epoch.
 * Call reset only after a new login establishes a different session.
 */
export class SessionExpiryController {
  readonly #listeners = new Set<SessionExpiryListener>();
  readonly #activeRequests = new Set<(reason: unknown) => void>();
  #expiry: Promise<void> | undefined;
  #expiryContext: SessionExpiryContext | undefined;
  #notifiedListeners = new WeakSet<SessionExpiryListener>();
  #generation = 0;

  constructor(listener?: SessionExpiryListener) {
    if (listener !== undefined) {
      this.subscribe(listener);
    }
  }

  get expired(): boolean {
    return this.#expiry !== undefined;
  }

  /** Snapshot this value when a request starts and pass it back to expire/registerRequest. */
  get generation(): number {
    return this.#generation;
  }

  subscribe(listener: SessionExpiryListener): () => void {
    if (typeof listener !== 'function') {
      throw new TypeError('Session expiry listener must be a function.');
    }

    this.#listeners.add(listener);

    if (this.#expiry !== undefined && this.#expiryContext !== undefined) {
      void this.#notify(listener, this.#expiryContext);
    }

    return () => {
      this.#listeners.delete(listener);
    };
  }

  /**
   * Registers a direct browser request so reset/expiry can cancel work outside
   * React Query as well. A stale generation is aborted immediately.
   */
  registerRequest(
    abort: (reason: unknown) => void,
    observedGeneration: number = this.#generation,
  ): () => void {
    if (typeof abort !== 'function') {
      throw new TypeError('Request abort handler must be a function.');
    }

    if (observedGeneration !== this.#generation || this.#expiry !== undefined) {
      abort(createSessionChangedAbortReason());
      return () => undefined;
    }

    this.#activeRequests.add(abort);
    return () => {
      this.#activeRequests.delete(abort);
    };
  }

  expire(context: SessionExpiryContext = {}, observedGeneration?: number): Promise<void> {
    const resolvedGeneration =
      observedGeneration ?? resolveSessionExpiryErrorGeneration(context.error) ?? this.#generation;

    // A response from the previous login epoch must never clear the new
    // user's cache or redirect the browser away from the new session.
    if (resolvedGeneration !== this.#generation) {
      return Promise.resolve();
    }

    if (this.#expiry !== undefined) {
      return this.#expiry;
    }

    this.#abortActiveRequests();
    const listeners = [...this.#listeners];
    const safeContext = Object.freeze({ ...context });
    this.#expiryContext = safeContext;

    this.#expiry = Promise.allSettled(
      listeners.map((listener) => this.#notify(listener, safeContext)),
    ).then(() => undefined);

    return this.#expiry;
  }

  reset(): void {
    this.#abortActiveRequests();
    this.#generation += 1;
    this.#expiry = undefined;
    this.#expiryContext = undefined;
    this.#notifiedListeners = new WeakSet<SessionExpiryListener>();
  }

  #abortActiveRequests(): void {
    const requests = [...this.#activeRequests];
    this.#activeRequests.clear();
    const reason = createSessionChangedAbortReason();
    for (const abort of requests) {
      try {
        abort(reason);
      } catch {
        // A consumer-supplied abort hook cannot prevent session cleanup.
      }
    }
  }

  #notify(listener: SessionExpiryListener, context: SessionExpiryContext): Promise<void> {
    if (this.#notifiedListeners.has(listener)) {
      return Promise.resolve();
    }

    this.#notifiedListeners.add(listener);
    return Promise.resolve()
      .then(() => listener(context))
      .then(() => undefined)
      .catch(() => undefined);
  }
}

/**
 * Keeps the request generation on the in-memory transport error without
 * adding it to the serializable ApiError body exposed across the BFF boundary.
 */
export function associateSessionExpiryErrorGeneration(
  error: ApiError,
  observedGeneration: number,
): void {
  sessionExpiryErrorGenerations.set(error, observedGeneration);
}

function resolveSessionExpiryErrorGeneration(error: ApiError | undefined): number | undefined {
  return error === undefined ? undefined : sessionExpiryErrorGenerations.get(error);
}

function createSessionChangedAbortReason(): DOMException {
  return new DOMException('The authentication session changed.', 'AbortError');
}
