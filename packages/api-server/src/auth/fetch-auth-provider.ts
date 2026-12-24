import { ApiError, assertSafeApiPath } from '@repo/api-core';

import {
  mergeTokenRefresh,
  type AuthRequestMetadata,
  type AuthProvider,
  type LoginResult,
  type TokenRefreshPayload,
} from './auth.types';
import type { TokenSet } from '../session/session.types';

export class AuthUpstreamError extends ApiError {
  constructor(status: number, options?: ErrorOptions) {
    super({
      code: 'AUTH_UPSTREAM_ERROR',
      message: '인증 서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      status,
      retryable: status >= 500 || status === 408 || status === 429,
      ...(options?.cause === undefined ? {} : { cause: options.cause }),
    });
    this.name = 'AuthUpstreamError';
  }
}

export interface AuthResponseContext {
  readonly status: number;
  readonly ok: boolean;
}

export interface CreateFetchAuthProviderOptions<TLoginInput, TIdentity> {
  readonly upstreamBaseUrl: string;
  readonly loginPath: string;
  readonly refreshPath: string;
  readonly refreshMethod?: 'GET' | 'POST';
  readonly logoutPath?: string;
  readonly parseLogin: (
    value: unknown,
    context: AuthResponseContext,
    input: TLoginInput,
  ) => LoginResult<TIdentity>;
  readonly parseRefresh: (value: unknown, context: AuthResponseContext) => TokenRefreshPayload;
  readonly parseLogout?: (value: unknown, context: AuthResponseContext) => void;
  readonly serializeLogin?: (input: TLoginInput) => unknown;
  readonly fetch?: typeof globalThis.fetch;
  readonly timeoutMs?: number;
  readonly maxResponseBytes?: number;
}

/**
 * Fixed-origin auth transport. Tokens are accepted and returned only through
 * server-only types; response headers and raw bodies never leave this adapter.
 */
export function createFetchAuthProvider<TLoginInput, TIdentity>(
  options: CreateFetchAuthProviderOptions<TLoginInput, TIdentity>,
): AuthProvider<TLoginInput, TIdentity> {
  const baseUrl = parseUpstreamBaseUrl(options.upstreamBaseUrl);
  assertSafeApiPath(options.loginPath);
  assertSafeApiPath(options.refreshPath);
  if (options.logoutPath !== undefined) {
    assertSafeApiPath(options.logoutPath);
    if (options.parseLogout === undefined) {
      throw new TypeError('logoutPath를 사용하려면 parseLogout이 필요합니다.');
    }
  }
  const logoutPath = options.logoutPath;
  const parseLogout = options.parseLogout;
  const fetchImplementation = options.fetch ?? globalThis.fetch;
  const timeoutMs = options.timeoutMs ?? 10_000;
  const maxResponseBytes = options.maxResponseBytes ?? 1024 * 1024;
  validatePositiveInteger(timeoutMs, 'timeoutMs');
  validatePositiveInteger(maxResponseBytes, 'maxResponseBytes');

  const requestJson = async (
    path: string,
    init: RequestInit,
    inputSignal?: AbortSignal,
  ): Promise<{ readonly value: unknown; readonly context: AuthResponseContext }> => {
    const abort = createRequestAbort(inputSignal, timeoutMs);
    try {
      let response: Response;
      try {
        response = await fetchImplementation(new URL(path, baseUrl), {
          ...init,
          cache: 'no-store',
          redirect: 'error',
          signal: abort.signal,
        });
      } catch (error: unknown) {
        throw new AuthUpstreamError(503, { cause: error });
      }

      const body = await readLimitedResponseBody(response, maxResponseBytes);
      let value: unknown;
      try {
        value = body.byteLength === 0 ? null : JSON.parse(new TextDecoder().decode(body));
      } catch (error: unknown) {
        throw new AuthUpstreamError(502, { cause: error });
      }

      return { value, context: { status: response.status, ok: response.ok } };
    } finally {
      abort.cleanup();
    }
  };

  return {
    async login(
      input: TLoginInput,
      metadata?: AuthRequestMetadata,
    ): Promise<LoginResult<TIdentity>> {
      const { value, context } = await requestJson(options.loginPath, {
        method: 'POST',
        headers: withAuthRequestMetadata(
          {
            accept: 'application/json',
            'cache-control': 'no-store',
            'content-type': 'application/json',
          },
          metadata,
        ),
        body: JSON.stringify(options.serializeLogin?.(input) ?? input),
      });
      return options.parseLogin(value, context, input);
    },

    async refresh(
      tokens: TokenSet,
      signal: AbortSignal,
      metadata?: AuthRequestMetadata,
    ): Promise<TokenSet> {
      const { value, context } = await requestJson(
        options.refreshPath,
        {
          method: options.refreshMethod ?? 'GET',
          headers: withAuthRequestMetadata(
            {
              accept: 'application/json',
              authorization: `Bearer ${tokens.accessToken}`,
              'cache-control': 'no-store',
              refreshtoken: tokens.refreshToken,
            },
            metadata,
          ),
        },
        signal,
      );
      return mergeTokenRefresh(tokens, options.parseRefresh(value, context));
    },
    ...(logoutPath === undefined || parseLogout === undefined
      ? {}
      : {
          async revoke(refreshToken: string, metadata?: AuthRequestMetadata): Promise<void> {
            const { value, context } = await requestJson(logoutPath, {
              method: 'POST',
              headers: withAuthRequestMetadata(
                {
                  accept: 'application/json',
                  'cache-control': 'no-store',
                  refreshtoken: refreshToken,
                },
                metadata,
              ),
            });
            parseLogout(value, context);
          },
        }),
  };
}

function withAuthRequestMetadata(
  initial: HeadersInit,
  metadata: AuthRequestMetadata | undefined,
): Headers {
  const headers = new Headers(initial);
  const clientIp = normalizeMetadataHeader(metadata?.clientIp, 256);
  const userAgent = normalizeMetadataHeader(metadata?.userAgent, 512);
  if (clientIp !== undefined) {
    headers.set('x-forwarded-for', clientIp);
  }
  if (userAgent !== undefined) {
    headers.set('user-agent', userAgent);
  }
  return headers;
}

function normalizeMetadataHeader(
  value: string | undefined,
  maximumLength: number,
): string | undefined {
  const normalized = value?.trim();
  if (
    normalized === undefined ||
    normalized.length === 0 ||
    normalized.length > maximumLength ||
    /[\u0000-\u001f\u007f]/u.test(normalized)
  ) {
    return undefined;
  }
  return normalized;
}

interface RequestAbort {
  readonly signal: AbortSignal;
  readonly cleanup: () => void;
}

function createRequestAbort(inputSignal: AbortSignal | undefined, timeoutMs: number): RequestAbort {
  const controller = new AbortController();
  const onInputAbort = (): void => controller.abort(inputSignal?.reason);
  if (inputSignal?.aborted === true) {
    onInputAbort();
  } else {
    inputSignal?.addEventListener('abort', onInputAbort, { once: true });
  }

  const timeout = setTimeout(() => {
    controller.abort(new DOMException('Auth request timed out.', 'TimeoutError'));
  }, timeoutMs);
  timeout.unref?.();

  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timeout);
      inputSignal?.removeEventListener('abort', onInputAbort);
    },
  };
}

function parseUpstreamBaseUrl(value: string): URL {
  const url = new URL(value);
  if ((url.protocol !== 'https:' && url.protocol !== 'http:') || url.username || url.password) {
    throw new TypeError('upstreamBaseUrl은 credential이 없는 HTTP(S) URL이어야 합니다.');
  }
  return url;
}

async function readLimitedResponseBody(response: Response, maxBytes: number): Promise<Uint8Array> {
  const declaredLength = Number(response.headers.get('content-length'));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    await response.body?.cancel();
    throw new AuthUpstreamError(502);
  }
  if (response.body === null) {
    return new Uint8Array();
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      length += value.byteLength;
      if (length > maxBytes) {
        await reader.cancel();
        throw new AuthUpstreamError(502);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const result = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return result;
}

function validatePositiveInteger(value: number, name: string): void {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new TypeError(`${name}는 0보다 큰 정수여야 합니다.`);
  }
}
