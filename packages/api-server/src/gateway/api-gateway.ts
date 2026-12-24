import {
  ApiError,
  assertSafeApiPath,
  parseWithRuntimeSchema,
  unwrapBackendEnvelope,
} from '@repo/api-core';

import { decodeJwtExpiryHint } from '../jwt/decode-jwt-expiry-hint';
import type { AuthRequestMetadata } from '../auth/auth.types';
import {
  emitApiServerObservation,
  type ApiServerObservationListener,
  type GatewayUpstreamObservationOutcome,
} from '../observability/api-server-observability';
import {
  RefreshTemporarilyUnavailableError,
  SessionExpiredError,
  type RefreshCoordinator,
} from '../refresh/session-refresh-coordinator';
import {
  SessionNotFoundError,
  type SessionVault,
  type TokenSession,
} from '../session/session.types';
import type { GatewayRouteRegistry, RegisteredGatewayRoute } from './endpoint-route-registry';
import { validateGatewayRequestBody } from './gateway-request-body';

export interface GatewayRequest {
  readonly sessionId?: string;
  readonly method: string;
  readonly path: string;
  readonly headers: Headers;
  /** Replayable, size-limited request body prepared by the framework adapter. */
  readonly body?: Uint8Array;
  readonly signal?: AbortSignal;
  /** 로그인/refresh backend에만 전달하는 검증된 접속 출처다. */
  readonly authRequestMetadata?: AuthRequestMetadata;
}

export interface GatewayResult {
  readonly response: Response;
  readonly sessionExpired: boolean;
  /** Stateless vault refresh가 발급한 새 암호화 session cookie 값이다. */
  readonly sessionId?: string;
}

export interface ApiGateway {
  handle(input: GatewayRequest): Promise<GatewayResult>;
}

export interface UpstreamResponseContext {
  readonly status: number;
  readonly headers: Headers;
  readonly body: Uint8Array;
}

export type UpstreamResponseClassification = 'pass' | 'refresh' | 'expire';
export type UpstreamResponseClassifier = (
  context: UpstreamResponseContext,
) => UpstreamResponseClassification;
export type UpstreamErrorNormalizer = (
  value: unknown,
  context: UpstreamResponseContext,
) => ApiError;
export type UpstreamResponseNormalizer = (
  value: unknown,
  context: UpstreamResponseContext,
  route: RegisteredGatewayRoute,
) => unknown;

export interface CreateApiGatewayOptions {
  readonly upstreamBaseUrl: string;
  readonly routes: GatewayRouteRegistry;
  readonly vault: SessionVault;
  readonly refreshCoordinator: RefreshCoordinator;
  readonly classifyUpstreamResponse?: UpstreamResponseClassifier;
  /** Runs for every JSON response, including HTTP 200 business errors. */
  readonly normalizeUpstreamResponse?: UpstreamResponseNormalizer;
  readonly normalizeUpstreamError?: UpstreamErrorNormalizer;
  readonly fetch?: typeof globalThis.fetch;
  readonly requestHeaderAllowlist?: readonly string[];
  readonly responseHeaderAllowlist?: readonly string[];
  readonly maxRequestBytes?: number;
  readonly maxResponseBytes?: number;
  readonly timeoutMs?: number;
  readonly refreshSkewMs?: number;
  readonly now?: () => number;
  /** Receives privacy-safe aggregate events; listener failures are ignored. */
  readonly observe?: ApiServerObservationListener;
}

const FORBIDDEN_REQUEST_HEADERS = new Set([
  'authorization',
  'cookie',
  'host',
  'proxy-authorization',
  'refresh-token',
  'refreshtoken',
  'set-cookie',
]);
const DEFAULT_REQUEST_HEADERS = [
  'accept',
  'content-type',
  'idempotency-key',
  'if-match',
  'if-modified-since',
  'if-none-match',
  'x-request-id',
] as const;
const DEFAULT_RESPONSE_HEADERS = [
  'cache-control',
  'content-disposition',
  'content-length',
  'content-type',
  'etag',
  'last-modified',
  'retry-after',
  'x-request-id',
  'x-trace-id',
] as const;
const NO_BODY_STATUSES = new Set([204, 205, 304]);

export function createApiGateway(options: CreateApiGatewayOptions): ApiGateway {
  const baseUrl = parseUpstreamBaseUrl(options.upstreamBaseUrl);
  const fetchImplementation = options.fetch ?? globalThis.fetch;
  const requestHeaders = createHeaderAllowlist(
    options.requestHeaderAllowlist ?? DEFAULT_REQUEST_HEADERS,
    true,
  );
  const responseHeaders = createHeaderAllowlist(
    options.responseHeaderAllowlist ?? DEFAULT_RESPONSE_HEADERS,
    false,
  );
  const maxRequestBytes = options.maxRequestBytes ?? 10 * 1024 * 1024;
  const maxResponseBytes = options.maxResponseBytes ?? 20 * 1024 * 1024;
  const timeoutMs = options.timeoutMs ?? 15_000;
  const refreshSkewMs = options.refreshSkewMs ?? 30_000;
  const now = options.now ?? Date.now;
  validatePositiveInteger(maxRequestBytes, 'maxRequestBytes');
  validatePositiveInteger(maxResponseBytes, 'maxResponseBytes');
  validatePositiveInteger(timeoutMs, 'timeoutMs');
  if (!Number.isSafeInteger(refreshSkewMs) || refreshSkewMs < 0) {
    throw new TypeError('refreshSkewMs는 0 이상의 정수여야 합니다.');
  }

  // A generic transport cannot distinguish an expired access token from other
  // 401 causes. Projects must opt in with their verified backend classifier.
  const classify = options.classifyUpstreamResponse ?? (() => 'pass');

  const gateway: ApiGateway = {
    async handle(input: GatewayRequest): Promise<GatewayResult> {
      let replacementSessionId: string | undefined;
      const rememberSession = (session: TokenSession): TokenSession => {
        if (session.sessionId !== input.sessionId) {
          replacementSessionId = session.sessionId;
        }
        return session;
      };

      const result = await (async (): Promise<GatewayResult> => {
        let path: string;
        try {
          assertSafeApiPath(input.path);
          path = input.path;
        } catch {
          return errorResult(new ApiError({ code: 'INVALID_API_PATH', status: 400 }), false);
        }

        const method = input.method.toUpperCase();
        const route = options.routes.resolve(method, path);
        if (route === null) {
          return errorResult(new ApiError({ code: 'API_ROUTE_NOT_ALLOWED', status: 404 }), false);
        }
        const requestTimeoutMs = route.timeoutMs ?? timeoutMs;
        if (input.body !== undefined && input.body.byteLength > maxRequestBytes) {
          return errorResult(new ApiError({ code: 'PAYLOAD_TOO_LARGE', status: 413 }), false);
        }
        const requestBodyError = validateGatewayRequestBody(
          route.requestMode,
          input.headers,
          input.body,
        );
        if (requestBodyError !== null) {
          return errorResult(requestBodyError, false);
        }

        // Public routes never decode a stale or malformed session cookie and their
        // business errors cannot invalidate an authenticated browser session.
        let session =
          route.auth === 'none' ? null : await readSession(options.vault, input.sessionId);
        if (route.auth === 'required' && session === null) {
          return sessionExpiredResult('AUTH_REQUIRED');
        }

        if (session !== null && route.auth !== 'none') {
          const waiting = await waitForActiveRefreshes(
            options.refreshCoordinator,
            session,
            input.signal,
          );
          if (waiting instanceof GatewayRefreshFailure) {
            return waiting.result;
          }
          if (waiting !== null) {
            session = rememberSession(waiting);
          }
        }

        if (
          session !== null &&
          route.auth !== 'none' &&
          shouldRefreshProactively(session, now(), refreshSkewMs)
        ) {
          const proactive = await refreshSession(
            options.refreshCoordinator,
            session,
            input.signal,
            input.authRequestMetadata,
          );
          if (proactive instanceof GatewayRefreshFailure) {
            return proactive.result;
          }
          session = rememberSession(proactive);
        }

        const first = await performUpstreamRequest({
          baseUrl,
          fetchImplementation,
          input,
          ...(route.auth === 'none' || session === null
            ? {}
            : { accessToken: session.tokens.accessToken }),
          requestHeaders,
          responseHeaders,
          maxResponseBytes,
          timeoutMs: requestTimeoutMs,
          observe: options.observe,
          replayed: false,
        });
        if (first instanceof ApiError) {
          return errorResult(first, false);
        }

        const firstClassification = classify(first.context);
        if (firstClassification === 'expire') {
          if (route.auth !== 'none' && session !== null) {
            const deleted = await options.vault.deleteIfVersion(session.sessionId, session.version);
            if (!deleted) {
              const current = await readSession(options.vault, session.sessionId);
              if (current !== null && current.version !== session.version) {
                rememberSession(current);
                if (!route.retryAfterRefresh) {
                  return unsafeReplayResult();
                }
                return retryWithCurrentSession({
                  baseUrl,
                  fetchImplementation,
                  input,
                  route,
                  session: current,
                  requestHeaders,
                  responseHeaders,
                  maxResponseBytes,
                  timeoutMs: requestTimeoutMs,
                  observe: options.observe,
                  classify,
                  vault: options.vault,
                  normalizeUpstreamResponse: options.normalizeUpstreamResponse,
                  normalizeUpstreamError: options.normalizeUpstreamError,
                });
              }
            }
            return sessionExpiredResult('SESSION_EXPIRED');
          }

          // An anonymous public/optional response cannot prove that a browser
          // session expired because no token was attached to this request.
          return finalizeUpstream(
            first,
            route,
            options.normalizeUpstreamResponse,
            options.normalizeUpstreamError,
          );
        }
        if (firstClassification !== 'refresh' || route.auth === 'none' || session === null) {
          return finalizeUpstream(
            first,
            route,
            options.normalizeUpstreamResponse,
            options.normalizeUpstreamError,
          );
        }

        const refreshed = await refreshSession(
          options.refreshCoordinator,
          session,
          input.signal,
          input.authRequestMetadata,
        );
        if (refreshed instanceof GatewayRefreshFailure) {
          return refreshed.result;
        }
        session = rememberSession(refreshed);

        if (!route.retryAfterRefresh) {
          return unsafeReplayResult();
        }

        const retried = await performUpstreamRequest({
          baseUrl,
          fetchImplementation,
          input,
          accessToken: session.tokens.accessToken,
          requestHeaders,
          responseHeaders,
          maxResponseBytes,
          timeoutMs: requestTimeoutMs,
          observe: options.observe,
          replayed: true,
        });
        if (retried instanceof ApiError) {
          return errorResult(retried, false);
        }

        const retryClassification = classify(retried.context);
        if (retryClassification === 'refresh' || retryClassification === 'expire') {
          return expireObservedSession(options.vault, session);
        }

        return finalizeUpstream(
          retried,
          route,
          options.normalizeUpstreamResponse,
          options.normalizeUpstreamError,
        );
      })();

      return replacementSessionId === undefined || result.sessionExpired
        ? result
        : { ...result, sessionId: replacementSessionId };
    },
  };

  if (options.observe === undefined) {
    return gateway;
  }

  return {
    async handle(input: GatewayRequest): Promise<GatewayResult> {
      const startedAt = Date.now();
      try {
        const result = await gateway.handle(input);
        emitApiServerObservation(options.observe, {
          name: 'gateway.request.completed',
          outcome: result.sessionExpired
            ? 'session_expired'
            : result.response.ok
              ? 'success'
              : 'error',
          status: result.response.status,
          durationMs: elapsedMilliseconds(startedAt),
        });
        return result;
      } catch (error: unknown) {
        emitApiServerObservation(options.observe, {
          name: 'gateway.request.completed',
          outcome: 'error',
          status: 500,
          durationMs: elapsedMilliseconds(startedAt),
        });
        throw error;
      }
    },
  };
}

class GatewayRefreshFailure {
  constructor(readonly result: GatewayResult) {}
}

async function waitForActiveRefreshes(
  coordinator: RefreshCoordinator,
  session: TokenSession,
  signal: AbortSignal | undefined,
): Promise<TokenSession | null | GatewayRefreshFailure> {
  try {
    let current = session;
    // A v1 waiter may observe v2 just as another request begins refreshing v2.
    // Recheck the returned generation until it has no active refresh lock.
    for (let transition = 0; transition < 16; transition += 1) {
      const waiting = await waitForRequest(
        coordinator.waitForInFlight(current.sessionId, current.version),
        signal,
      );
      if (waiting === null) {
        return current.version === session.version ? null : current;
      }
      current = waiting;
    }
    throw new RefreshTemporarilyUnavailableError(
      '인증 갱신 상태가 지나치게 빠르게 변경되고 있습니다.',
    );
  } catch (error: unknown) {
    if (error instanceof ApiError && error.code === 'REQUEST_ABORTED') {
      return new GatewayRefreshFailure(errorResult(error, false));
    }
    if (error instanceof SessionExpiredError || error instanceof SessionNotFoundError) {
      return new GatewayRefreshFailure(sessionExpiredResult('SESSION_EXPIRED'));
    }
    if (error instanceof RefreshTemporarilyUnavailableError) {
      return new GatewayRefreshFailure(
        errorResult(
          new ApiError({
            code: 'AUTH_REFRESH_UNAVAILABLE',
            message: error.message,
            status: 503,
            retryable: true,
          }),
          false,
        ),
      );
    }
    return new GatewayRefreshFailure(
      errorResult(new ApiError({ code: 'AUTH_REFRESH_FAILED', status: 502 }), false),
    );
  }
}

async function refreshSession(
  coordinator: RefreshCoordinator,
  session: TokenSession,
  signal: AbortSignal | undefined,
  metadata: AuthRequestMetadata | undefined,
): Promise<TokenSession | GatewayRefreshFailure> {
  try {
    return await waitForRequest(
      coordinator.refresh(session.sessionId, session.version, metadata),
      signal,
    );
  } catch (error: unknown) {
    if (error instanceof ApiError && error.code === 'REQUEST_ABORTED') {
      return new GatewayRefreshFailure(errorResult(error, false));
    }
    if (error instanceof SessionExpiredError || error instanceof SessionNotFoundError) {
      return new GatewayRefreshFailure(sessionExpiredResult('SESSION_EXPIRED'));
    }
    if (error instanceof RefreshTemporarilyUnavailableError) {
      return new GatewayRefreshFailure(
        errorResult(
          new ApiError({
            code: 'AUTH_REFRESH_UNAVAILABLE',
            message: error.message,
            status: 503,
            retryable: true,
          }),
          false,
        ),
      );
    }
    return new GatewayRefreshFailure(
      errorResult(new ApiError({ code: 'AUTH_REFRESH_FAILED', status: 502 }), false),
    );
  }
}

function waitForRequest<T>(promise: Promise<T>, signal: AbortSignal | undefined): Promise<T> {
  if (signal === undefined) {
    return promise;
  }
  if (signal.aborted) {
    return Promise.reject(new ApiError({ code: 'REQUEST_ABORTED', status: 408, retryable: false }));
  }

  return new Promise<T>((resolve, reject) => {
    const onAbort = (): void => {
      reject(new ApiError({ code: 'REQUEST_ABORTED', status: 408, retryable: false }));
    };
    signal.addEventListener('abort', onAbort, { once: true });
    promise.then(
      (value) => {
        signal.removeEventListener('abort', onAbort);
        resolve(value);
      },
      (error: unknown) => {
        signal.removeEventListener('abort', onAbort);
        reject(error);
      },
    );
  });
}

interface RetryWithCurrentSessionOptions {
  readonly baseUrl: URL;
  readonly fetchImplementation: typeof globalThis.fetch;
  readonly input: GatewayRequest;
  readonly route: RegisteredGatewayRoute;
  readonly session: TokenSession;
  readonly requestHeaders: ReadonlySet<string>;
  readonly responseHeaders: ReadonlySet<string>;
  readonly maxResponseBytes: number;
  readonly timeoutMs: number;
  readonly observe: ApiServerObservationListener | undefined;
  readonly classify: UpstreamResponseClassifier;
  readonly vault: SessionVault;
  readonly normalizeUpstreamResponse: UpstreamResponseNormalizer | undefined;
  readonly normalizeUpstreamError: UpstreamErrorNormalizer | undefined;
}

async function retryWithCurrentSession(
  options: RetryWithCurrentSessionOptions,
): Promise<GatewayResult> {
  const retried = await performUpstreamRequest({
    baseUrl: options.baseUrl,
    fetchImplementation: options.fetchImplementation,
    input: options.input,
    accessToken: options.session.tokens.accessToken,
    requestHeaders: options.requestHeaders,
    responseHeaders: options.responseHeaders,
    maxResponseBytes: options.maxResponseBytes,
    timeoutMs: options.timeoutMs,
    observe: options.observe,
    replayed: true,
  });
  if (retried instanceof ApiError) {
    return errorResult(retried, false);
  }

  const classification = options.classify(retried.context);
  if (classification === 'refresh' || classification === 'expire') {
    return expireObservedSession(options.vault, options.session);
  }

  return finalizeUpstream(
    retried,
    options.route,
    options.normalizeUpstreamResponse,
    options.normalizeUpstreamError,
  );
}

function unsafeReplayResult(): GatewayResult {
  return errorResult(
    new ApiError({
      code: 'AUTH_RETRY_UNSAFE',
      message:
        '인증은 갱신되었지만 중복 실행을 막기 위해 요청을 자동 재시도하지 않았습니다. 다시 시도해 주세요.',
      status: 409,
      retryable: false,
    }),
    false,
  );
}

async function expireObservedSession(
  vault: SessionVault,
  session: TokenSession,
): Promise<GatewayResult> {
  const deleted = await vault.deleteIfVersion(session.sessionId, session.version);
  if (!deleted) {
    const current = await readSession(vault, session.sessionId);
    if (current !== null && current.version !== session.version) {
      return errorResult(
        new ApiError({
          code: 'AUTH_SESSION_CHANGED',
          message: '인증 정보가 변경되었습니다. 요청 상태를 확인한 뒤 다시 시도해 주세요.',
          status: 409,
          retryable: false,
        }),
        false,
      );
    }
  }
  return sessionExpiredResult('SESSION_EXPIRED');
}

interface PerformUpstreamRequestOptions {
  readonly baseUrl: URL;
  readonly fetchImplementation: typeof globalThis.fetch;
  readonly input: GatewayRequest;
  readonly accessToken?: string;
  readonly requestHeaders: ReadonlySet<string>;
  readonly responseHeaders: ReadonlySet<string>;
  readonly maxResponseBytes: number;
  readonly timeoutMs: number;
  readonly observe: ApiServerObservationListener | undefined;
  readonly replayed: boolean;
}

interface BufferedUpstreamResponse {
  readonly context: UpstreamResponseContext;
  readonly response: Response;
}

async function performUpstreamRequest(
  options: PerformUpstreamRequestOptions,
): Promise<BufferedUpstreamResponse | ApiError> {
  const startedAt = Date.now();
  let responseStatus: number | undefined;
  const headers = filterHeaders(options.input.headers, options.requestHeaders);
  if (options.accessToken !== undefined) {
    headers.set('authorization', `Bearer ${options.accessToken}`);
  }

  const abort = createRequestAbort(options.input.signal, options.timeoutMs);
  try {
    const response = await options.fetchImplementation(
      new URL(options.input.path, options.baseUrl),
      {
        method: options.input.method.toUpperCase(),
        headers,
        ...(options.input.body === undefined ? {} : { body: Buffer.from(options.input.body) }),
        cache: 'no-store',
        redirect: 'error',
        signal: abort.signal,
      },
    );
    responseStatus = response.status;
    const body = await readLimitedResponseBody(response, options.maxResponseBytes);
    const filteredHeaders = filterHeaders(response.headers, options.responseHeaders);
    const context: UpstreamResponseContext = {
      status: response.status,
      headers: filteredHeaders,
      body,
    };
    emitUpstreamObservation(options, 'response', startedAt, response.status);
    return {
      context,
      response: new Response(NO_BODY_STATUSES.has(response.status) ? null : Buffer.from(body), {
        status: response.status,
        statusText: response.statusText,
        headers: filteredHeaders,
      }),
    };
  } catch (error: unknown) {
    if (error instanceof ApiError) {
      emitUpstreamObservation(options, 'invalid_response', startedAt, responseStatus);
      return error;
    }
    if (abort.timedOut()) {
      emitUpstreamObservation(options, 'timeout', startedAt);
      return new ApiError({ code: 'UPSTREAM_TIMEOUT', status: 504, cause: error });
    }
    if (options.input.signal?.aborted === true) {
      emitUpstreamObservation(options, 'aborted', startedAt);
      return new ApiError({ code: 'REQUEST_ABORTED', status: 408, retryable: false, cause: error });
    }
    emitUpstreamObservation(options, 'unavailable', startedAt);
    return new ApiError({ code: 'UPSTREAM_UNAVAILABLE', status: 502, cause: error });
  } finally {
    abort.cleanup();
  }
}

function emitUpstreamObservation(
  options: PerformUpstreamRequestOptions,
  outcome: GatewayUpstreamObservationOutcome,
  startedAt: number,
  status?: number,
): void {
  emitApiServerObservation(options.observe, {
    name: 'gateway.upstream.completed',
    outcome,
    ...(status === undefined ? {} : { status }),
    durationMs: elapsedMilliseconds(startedAt),
    replayed: options.replayed,
  });
}

function elapsedMilliseconds(startedAt: number): number {
  return Math.max(0, Date.now() - startedAt);
}

function finalizeUpstream(
  upstream: BufferedUpstreamResponse,
  route: RegisteredGatewayRoute,
  normalizeResponse: UpstreamResponseNormalizer | undefined,
  normalize: UpstreamErrorNormalizer | undefined,
): GatewayResult {
  if (route.responseMode === 'blob') {
    if (upstream.response.ok) {
      return { response: upstream.response, sessionExpired: false };
    }
    return normalize === undefined
      ? errorResult(
          new ApiError({ code: 'UPSTREAM_ERROR', status: upstream.context.status }),
          false,
          upstream.context.headers,
        )
      : normalizeUpstreamError(null, upstream, normalize);
  }

  if (route.responseMode === 'no-content') {
    if (!upstream.response.ok) {
      return normalize === undefined
        ? errorResult(
            new ApiError({ code: 'UPSTREAM_ERROR', status: upstream.context.status }),
            false,
            upstream.context.headers,
          )
        : normalizeUpstreamError(null, upstream, normalize);
    }

    if (
      (upstream.context.status === 204 || upstream.context.status === 205) &&
      upstream.context.body.byteLength === 0
    ) {
      const headers = new Headers(upstream.context.headers);
      headers.delete('content-length');
      return { response: new Response(null, { status: 204, headers }), sessionExpired: false };
    }

    // Give a project JSON normalizer the opportunity to surface a business
    // error carried in an HTTP 2xx envelope, but never turn a successful body
    // into a false no-content success.
    if (upstream.context.body.byteLength > 0 && normalizeResponse !== undefined) {
      try {
        const value = JSON.parse(new TextDecoder().decode(upstream.context.body)) as unknown;
        normalizeResponse(value, upstream.context, route);
      } catch (error: unknown) {
        return errorResult(
          error instanceof ApiError
            ? error
            : new ApiError({
                code: 'INVALID_RESPONSE',
                status: 502,
                retryable: false,
                cause: error,
              }),
          false,
          upstream.context.headers,
        );
      }
    }

    return errorResult(
      new ApiError({ code: 'INVALID_RESPONSE', status: 502, retryable: false }),
      false,
      upstream.context.headers,
    );
  }

  if (
    route.responseMode === 'json-or-no-content' &&
    (upstream.context.status === 204 || upstream.context.status === 205) &&
    upstream.context.body.byteLength === 0
  ) {
    try {
      parseWithRuntimeSchema(route.schema, undefined);
      const headers = new Headers(upstream.context.headers);
      headers.delete('content-length');
      return { response: new Response(null, { status: 204, headers }), sessionExpired: false };
    } catch (error: unknown) {
      return errorResult(
        error instanceof ApiError
          ? error
          : new ApiError({
              code: 'INVALID_RESPONSE',
              status: 502,
              retryable: false,
              cause: error,
            }),
        false,
        upstream.context.headers,
      );
    }
  }

  let value: unknown;
  try {
    value =
      upstream.context.body.byteLength === 0
        ? null
        : JSON.parse(new TextDecoder().decode(upstream.context.body));
  } catch (error: unknown) {
    return errorResult(
      new ApiError({ code: 'INVALID_RESPONSE', status: 502, retryable: false, cause: error }),
      false,
      upstream.context.headers,
    );
  }

  if (!upstream.response.ok && normalizeResponse === undefined && normalize !== undefined) {
    return normalizeUpstreamError(value, upstream, normalize);
  }

  try {
    const domain =
      normalizeResponse === undefined
        ? unwrapBackendEnvelope(value, route.schema)
        : normalizeResponse(value, upstream.context, route);
    if (!upstream.response.ok) {
      return errorResult(
        new ApiError({ code: 'UPSTREAM_ERROR', status: upstream.context.status }),
        false,
        upstream.context.headers,
      );
    }
    const headers = new Headers(upstream.context.headers);
    headers.delete('content-length');
    headers.set('content-type', 'application/json; charset=utf-8');
    return {
      response: new Response(JSON.stringify(domain), { status: upstream.response.status, headers }),
      sessionExpired: false,
    };
  } catch (error: unknown) {
    return errorResult(
      error instanceof ApiError
        ? error
        : new ApiError({ code: 'INVALID_RESPONSE', status: 502, retryable: false, cause: error }),
      false,
      upstream.context.headers,
    );
  }
}

function normalizeUpstreamError(
  value: unknown,
  upstream: BufferedUpstreamResponse,
  normalize: UpstreamErrorNormalizer,
): GatewayResult {
  try {
    return errorResult(normalize(value, upstream.context), false, upstream.context.headers);
  } catch {
    return errorResult(
      new ApiError({ code: 'UPSTREAM_ERROR', status: upstream.context.status }),
      false,
      upstream.context.headers,
    );
  }
}

function sessionExpiredResult(code: 'AUTH_REQUIRED' | 'SESSION_EXPIRED'): GatewayResult {
  return errorResult(new ApiError({ code, status: 401, retryable: false }), true);
}

function errorResult(
  error: ApiError,
  sessionExpired: boolean,
  upstreamHeaders?: Headers,
): GatewayResult {
  const headers = new Headers({
    'cache-control': 'no-store',
    'content-type': 'application/json; charset=utf-8',
  });
  for (const name of ['retry-after', 'x-request-id', 'x-trace-id']) {
    const value = upstreamHeaders?.get(name);
    if (value !== undefined && value !== null) {
      headers.set(name, value);
    }
  }

  return {
    response: new Response(JSON.stringify(error.toBody()), {
      status: error.status === 0 ? 500 : error.status,
      headers,
    }),
    sessionExpired,
  };
}

function shouldRefreshProactively(session: TokenSession, now: number, skewMs: number): boolean {
  const expiry =
    session.tokens.accessTokenExpiresAt ?? decodeJwtExpiryHint(session.tokens.accessToken);
  return expiry !== undefined && expiry <= now + skewMs;
}

async function readSession(
  vault: SessionVault,
  sessionId: string | undefined,
): Promise<TokenSession | null> {
  if (sessionId === undefined) {
    return null;
  }
  try {
    return await vault.read(sessionId);
  } catch (error: unknown) {
    if (error instanceof SessionNotFoundError || error instanceof TypeError) {
      return null;
    }
    throw error;
  }
}

function createHeaderAllowlist(values: readonly string[], request: boolean): ReadonlySet<string> {
  const result = new Set<string>();
  for (const value of values) {
    const normalized = value.toLowerCase().trim();
    if (!/^[a-z0-9-]+$/.test(normalized)) {
      throw new TypeError('Header allowlist에 올바르지 않은 이름이 있습니다.');
    }
    if ((request && FORBIDDEN_REQUEST_HEADERS.has(normalized)) || normalized === 'set-cookie') {
      throw new TypeError(`민감한 header는 allowlist에 추가할 수 없습니다: ${normalized}`);
    }
    result.add(normalized);
  }
  return result;
}

function filterHeaders(source: Headers, allowlist: ReadonlySet<string>): Headers {
  const result = new Headers();
  source.forEach((value, key) => {
    if (allowlist.has(key.toLowerCase())) {
      result.set(key, value);
    }
  });
  return result;
}

async function readLimitedResponseBody(response: Response, maxBytes: number): Promise<Uint8Array> {
  const declaredLength = Number(response.headers.get('content-length'));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    await response.body?.cancel();
    throw new ApiError({ code: 'UPSTREAM_RESPONSE_TOO_LARGE', status: 502 });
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
        throw new ApiError({ code: 'UPSTREAM_RESPONSE_TOO_LARGE', status: 502 });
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

interface RequestAbort {
  readonly signal: AbortSignal;
  readonly timedOut: () => boolean;
  readonly cleanup: () => void;
}

function createRequestAbort(inputSignal: AbortSignal | undefined, timeoutMs: number): RequestAbort {
  const controller = new AbortController();
  let didTimeOut = false;
  const timeout = setTimeout(() => {
    didTimeOut = true;
    controller.abort(new DOMException('Request timed out', 'TimeoutError'));
  }, timeoutMs);
  const onInputAbort = (): void => controller.abort(inputSignal?.reason);
  if (inputSignal?.aborted === true) {
    onInputAbort();
  } else {
    inputSignal?.addEventListener('abort', onInputAbort, { once: true });
  }

  return {
    signal: controller.signal,
    timedOut: () => didTimeOut,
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

function validatePositiveInteger(value: number, name: string): void {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new TypeError(`${name}는 0보다 큰 정수여야 합니다.`);
  }
}
