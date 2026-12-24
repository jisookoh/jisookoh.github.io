import { randomBytes } from 'node:crypto';

import {
  SessionNotFoundError,
  SessionVersionConflictError,
  copyTokenSession,
  copyTokenSet,
  type SessionVault,
  type TokenSession,
  type TokenSet,
  validateSessionId,
  validateTokenSet,
} from './session.types';

interface StoredSession {
  readonly session: TokenSession;
  readonly expiresAt: number;
}

export interface InMemorySessionVaultOptions {
  readonly sessionTtlMs?: number;
  readonly now?: () => number;
  readonly createSessionId?: () => string;
}

const DEFAULT_SESSION_TTL_MS = 8 * 60 * 60 * 1_000;

/** Intended only for local development and tests. */
export class InMemorySessionVault implements SessionVault {
  readonly #sessions = new Map<string, StoredSession>();
  readonly #sessionTtlMs: number;
  readonly #now: () => number;
  readonly #createSessionId: () => string;

  constructor(options: InMemorySessionVaultOptions = {}) {
    this.#sessionTtlMs = options.sessionTtlMs ?? DEFAULT_SESSION_TTL_MS;
    this.#now = options.now ?? Date.now;
    this.#createSessionId =
      options.createSessionId ?? (() => randomBytes(32).toString('base64url'));

    if (!Number.isFinite(this.#sessionTtlMs) || this.#sessionTtlMs <= 0) {
      throw new TypeError('sessionTtlMs는 0보다 커야 합니다.');
    }
  }

  async read(sessionId: string): Promise<TokenSession | null> {
    validateSessionId(sessionId);
    return this.#readCurrent(sessionId);
  }

  #readCurrent(sessionId: string): TokenSession | null {
    const stored = this.#sessions.get(sessionId);
    if (stored === undefined) {
      return null;
    }

    if (stored.expiresAt <= this.#now()) {
      this.#sessions.delete(sessionId);
      return null;
    }

    return copyTokenSession(stored.session);
  }

  async create(subject: string, tokens: TokenSet): Promise<TokenSession> {
    if (subject.length === 0 || subject.length > 2_048) {
      throw new TypeError('subject 길이가 올바르지 않습니다.');
    }
    validateTokenSet(tokens);

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const sessionId = this.#createSessionId();
      validateSessionId(sessionId);
      if (this.#sessions.has(sessionId)) {
        continue;
      }

      const session: TokenSession = {
        sessionId,
        subject,
        tokens: copyTokenSet(tokens),
        version: 1,
      };
      this.#sessions.set(sessionId, {
        session,
        expiresAt: this.#now() + this.#sessionTtlMs,
      });
      return copyTokenSession(session);
    }

    throw new Error('고유한 세션 ID를 생성하지 못했습니다.');
  }

  async replaceTokens(
    sessionId: string,
    expectedVersion: number,
    tokens: TokenSet,
  ): Promise<TokenSession> {
    validateSessionId(sessionId);
    validateTokenSet(tokens);
    const current = this.#readCurrent(sessionId);
    if (current === null) {
      throw new SessionNotFoundError();
    }
    if (current.version !== expectedVersion) {
      throw new SessionVersionConflictError();
    }

    const next: TokenSession = {
      sessionId,
      subject: current.subject,
      tokens: copyTokenSet(tokens),
      version: current.version + 1,
    };
    const stored = this.#sessions.get(sessionId);
    if (stored === undefined) {
      throw new SessionNotFoundError();
    }
    this.#sessions.set(sessionId, { session: next, expiresAt: stored.expiresAt });
    return copyTokenSession(next);
  }

  async delete(sessionId: string): Promise<void> {
    validateSessionId(sessionId);
    this.#sessions.delete(sessionId);
  }

  async deleteIfVersion(sessionId: string, expectedVersion: number): Promise<boolean> {
    validateSessionId(sessionId);
    const current = this.#readCurrent(sessionId);
    if (current === null || current.version !== expectedVersion) {
      return false;
    }

    return this.#sessions.delete(sessionId);
  }
}
