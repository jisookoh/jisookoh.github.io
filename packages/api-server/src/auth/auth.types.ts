import type { TokenSet } from '../session/session.types';

export interface LoginResult<TIdentity> {
  readonly identity: TIdentity;
  readonly tokens: TokenSet;
}

export interface AuthRequestMetadata {
  /** 신뢰 경계가 검증한 실제 client IP다. 브라우저 header를 직접 전달하지 않는다. */
  readonly clientIp?: string;
  readonly userAgent?: string;
}

export interface AuthProvider<TLoginInput = unknown, TIdentity = unknown> {
  login(input: TLoginInput, metadata?: AuthRequestMetadata): Promise<LoginResult<TIdentity>>;
  /**
   * Implementations must pass `signal` to the underlying I/O operation. This
   * lets the coordinator stop the real refresh request before releasing its
   * distributed lock when the refresh deadline is exceeded.
   */
  refresh(tokens: TokenSet, signal: AbortSignal, metadata?: AuthRequestMetadata): Promise<TokenSet>;
  revoke?(refreshToken: string, metadata?: AuthRequestMetadata): Promise<void>;
}

export interface TokenRefreshPayload {
  readonly accessToken: string;
  readonly refreshToken?: string;
  readonly accessTokenExpiresAt?: number;
  readonly refreshTokenExpiresAt?: number;
}

/**
 * Applies optional refresh-token rotation without ever manufacturing a token.
 * Expiry metadata is retained when the refresh response omits it.
 */
export function mergeTokenRefresh(current: TokenSet, refreshed: TokenRefreshPayload): TokenSet {
  const accessTokenExpiresAt = refreshed.accessTokenExpiresAt;
  const refreshTokenExpiresAt =
    refreshed.refreshTokenExpiresAt ??
    (refreshed.refreshToken === undefined ? current.refreshTokenExpiresAt : undefined);

  return {
    accessToken: refreshed.accessToken,
    refreshToken: refreshed.refreshToken ?? current.refreshToken,
    ...(accessTokenExpiresAt === undefined ? {} : { accessTokenExpiresAt }),
    ...(refreshTokenExpiresAt === undefined ? {} : { refreshTokenExpiresAt }),
  };
}
