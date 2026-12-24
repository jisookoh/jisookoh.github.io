import { TokenCipherError, type TokenCipher } from '../crypto/token-cipher';
import {
  SessionNotFoundError,
  SessionVersionConflictError,
  copyTokenSet,
  type SessionVault,
  type TokenSession,
  type TokenSet,
  validateSessionId,
  validateTokenSet,
} from './session.types';

// api-next의 3,400자 × 4 chunk 제한보다 여유를 둔다.
const DEFAULT_MAX_COOKIE_VALUE_BYTES = 13_500;

interface CookieSessionPayload {
  readonly expiresAt: number;
  readonly subject: string;
  readonly tokens: TokenSet;
  readonly version: number;
}

export interface EncryptedCookieSessionVaultOptions {
  readonly cipher: TokenCipher;
  readonly namespace: string;
  readonly sessionTtlMs: number;
  readonly maxCookieValueBytes?: number;
  readonly now?: () => number;
}

/**
 * Stateless session vault backed by an authenticated, encrypted HttpOnly cookie.
 * The caller must write a returned replacement sessionId back to the response.
 */
export class EncryptedCookieSessionVault implements SessionVault {
  readonly #cipher: TokenCipher;
  readonly #associatedData: string;
  readonly #sessionTtlMs: number;
  readonly #maxCookieValueBytes: number;
  readonly #now: () => number;

  constructor(options: EncryptedCookieSessionVaultOptions) {
    if (!/^[A-Za-z0-9:_-]{1,128}$/u.test(options.namespace)) {
      throw new TypeError('cookie session namespace 형식이 올바르지 않습니다.');
    }
    if (!Number.isSafeInteger(options.sessionTtlMs) || options.sessionTtlMs <= 0) {
      throw new TypeError('sessionTtlMs는 0보다 커야 합니다.');
    }
    const maxCookieValueBytes = options.maxCookieValueBytes ?? DEFAULT_MAX_COOKIE_VALUE_BYTES;
    if (!Number.isSafeInteger(maxCookieValueBytes) || maxCookieValueBytes < 512) {
      throw new TypeError('maxCookieValueBytes는 512 이상의 정수여야 합니다.');
    }

    this.#cipher = options.cipher;
    this.#associatedData = `wallet-cookie-session:${options.namespace}`;
    this.#sessionTtlMs = options.sessionTtlMs;
    this.#maxCookieValueBytes = maxCookieValueBytes;
    this.#now = options.now ?? Date.now;
  }

  async read(sessionId: string): Promise<TokenSession | null> {
    validateSessionId(sessionId);
    const payload = this.#decode(sessionId);
    if (payload === null || payload.expiresAt <= this.#now()) {
      return null;
    }
    return toTokenSession(sessionId, payload);
  }

  async create(subject: string, tokens: TokenSet): Promise<TokenSession> {
    validateSubject(subject);
    validateTokenSet(tokens);
    const payload: CookieSessionPayload = {
      expiresAt: this.#now() + this.#sessionTtlMs,
      subject,
      tokens: copyTokenSet(tokens),
      version: 1,
    };
    const sessionId = this.#encode(payload);
    return toTokenSession(sessionId, payload);
  }

  async replaceTokens(
    sessionId: string,
    expectedVersion: number,
    tokens: TokenSet,
  ): Promise<TokenSession> {
    validateSessionId(sessionId);
    validateTokenSet(tokens);
    const current = this.#decode(sessionId);
    if (current === null || current.expiresAt <= this.#now()) {
      throw new SessionNotFoundError();
    }
    if (current.version !== expectedVersion) {
      throw new SessionVersionConflictError();
    }

    const payload: CookieSessionPayload = {
      expiresAt: current.expiresAt,
      subject: current.subject,
      tokens: copyTokenSet(tokens),
      version: current.version + 1,
    };
    const nextSessionId = this.#encode(payload);
    return toTokenSession(nextSessionId, payload);
  }

  async delete(sessionId: string): Promise<void> {
    validateSessionId(sessionId);
    // Stateless sessions are invalidated by clearing the response cookie.
  }

  async deleteIfVersion(sessionId: string, expectedVersion: number): Promise<boolean> {
    const session = await this.read(sessionId);
    return session !== null && session.version === expectedVersion;
  }

  #encode(payload: CookieSessionPayload): string {
    const encoded = this.#cipher.encrypt(JSON.stringify(payload), this.#associatedData);
    if (Buffer.byteLength(encoded, 'utf8') > this.#maxCookieValueBytes) {
      throw new TypeError('암호화된 세션이 브라우저 쿠키 크기 제한을 초과했습니다.');
    }
    return encoded;
  }

  #decode(sessionId: string): CookieSessionPayload | null {
    try {
      const value: unknown = JSON.parse(this.#cipher.decrypt(sessionId, this.#associatedData));
      if (!isCookieSessionPayload(value)) {
        return null;
      }
      validateTokenSet(value.tokens);
      return value;
    } catch (error: unknown) {
      if (
        error instanceof TokenCipherError ||
        error instanceof SyntaxError ||
        error instanceof TypeError
      ) {
        return null;
      }
      throw error;
    }
  }
}

function validateSubject(subject: string): void {
  if (subject.length === 0 || subject.length > 2_048) {
    throw new TypeError('subject 길이가 올바르지 않습니다.');
  }
}

function toTokenSession(sessionId: string, payload: CookieSessionPayload): TokenSession {
  return {
    sessionId,
    subject: payload.subject,
    tokens: copyTokenSet(payload.tokens),
    version: payload.version,
  };
}

function isCookieSessionPayload(value: unknown): value is CookieSessionPayload {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.subject === 'string' &&
    candidate.subject.length > 0 &&
    candidate.subject.length <= 2_048 &&
    Number.isSafeInteger(candidate.version) &&
    (candidate.version as number) >= 1 &&
    Number.isSafeInteger(candidate.expiresAt) &&
    (candidate.expiresAt as number) > 0 &&
    typeof candidate.tokens === 'object' &&
    candidate.tokens !== null
  );
}
