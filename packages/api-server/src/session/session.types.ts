export interface TokenSet {
  readonly accessToken: string;
  readonly refreshToken: string;
  /** Epoch milliseconds. This is only a scheduling hint, never proof of validity. */
  readonly accessTokenExpiresAt?: number;
  /** Epoch milliseconds. This is only a scheduling hint, never proof of validity. */
  readonly refreshTokenExpiresAt?: number;
}

export interface TokenSession {
  readonly sessionId: string;
  readonly subject: string;
  readonly tokens: TokenSet;
  readonly version: number;
}

export interface SessionVault {
  read(sessionId: string): Promise<TokenSession | null>;
  create(subject: string, tokens: TokenSet): Promise<TokenSession>;
  replaceTokens(
    sessionId: string,
    expectedVersion: number,
    tokens: TokenSet,
  ): Promise<TokenSession>;
  delete(sessionId: string): Promise<void>;
  deleteIfVersion(sessionId: string, expectedVersion: number): Promise<boolean>;
}

/**
 * Optional production capability for committing a refresh result only while
 * the caller still owns the matching distributed lock. Implementations must
 * verify the lock and mutate the session in one storage transaction.
 */
export interface AtomicRefreshSessionVault extends SessionVault {
  replaceTokensIfRefreshLockOwned(
    sessionId: string,
    expectedVersion: number,
    lockOwner: string,
    tokens: TokenSet,
  ): Promise<TokenSession>;
  deleteIfVersionAndRefreshLockOwned(
    sessionId: string,
    expectedVersion: number,
    lockOwner: string,
  ): Promise<boolean>;
}

export class SessionNotFoundError extends Error {
  readonly code = 'SESSION_NOT_FOUND';

  constructor() {
    super('세션을 찾을 수 없습니다.');
    this.name = 'SessionNotFoundError';
  }
}

export class SessionVersionConflictError extends Error {
  readonly code = 'SESSION_VERSION_CONFLICT';

  constructor() {
    super('세션이 이미 변경되었습니다.');
    this.name = 'SessionVersionConflictError';
  }
}

export class SessionLockOwnershipLostError extends Error {
  readonly code = 'SESSION_LOCK_OWNERSHIP_LOST';

  constructor() {
    super('인증 갱신 lock 소유권을 유지하지 못했습니다.');
    this.name = 'SessionLockOwnershipLostError';
  }
}

export function supportsAtomicRefreshSessionMutation(
  vault: SessionVault,
): vault is AtomicRefreshSessionVault {
  return (
    'replaceTokensIfRefreshLockOwned' in vault &&
    typeof vault.replaceTokensIfRefreshLockOwned === 'function' &&
    'deleteIfVersionAndRefreshLockOwned' in vault &&
    typeof vault.deleteIfVersionAndRefreshLockOwned === 'function'
  );
}

export function validateSessionId(sessionId: string): void {
  if (!/^[A-Za-z0-9_.-]{32,16384}$/.test(sessionId)) {
    throw new SessionNotFoundError();
  }
}

export function validateTokenSet(tokens: TokenSet): void {
  if (
    tokens.accessToken.length === 0 ||
    tokens.refreshToken.length === 0 ||
    tokens.accessToken.length > 65_536 ||
    tokens.refreshToken.length > 65_536
  ) {
    throw new TypeError('accessToken과 refreshToken 길이가 올바르지 않습니다.');
  }

  validateOptionalEpoch(tokens.accessTokenExpiresAt, 'accessTokenExpiresAt');
  validateOptionalEpoch(tokens.refreshTokenExpiresAt, 'refreshTokenExpiresAt');
}

function validateOptionalEpoch(value: number | undefined, name: string): void {
  if (value !== undefined && (!Number.isFinite(value) || value <= 0)) {
    throw new TypeError(`${name}은 유한한 양수여야 합니다.`);
  }
}

export function copyTokenSet(tokens: TokenSet): TokenSet {
  return {
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    ...(tokens.accessTokenExpiresAt === undefined
      ? {}
      : { accessTokenExpiresAt: tokens.accessTokenExpiresAt }),
    ...(tokens.refreshTokenExpiresAt === undefined
      ? {}
      : { refreshTokenExpiresAt: tokens.refreshTokenExpiresAt }),
  };
}

export function copyTokenSession(session: TokenSession): TokenSession {
  return {
    sessionId: session.sessionId,
    subject: session.subject,
    tokens: copyTokenSet(session.tokens),
    version: session.version,
  };
}
