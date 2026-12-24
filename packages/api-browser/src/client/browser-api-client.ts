import {
  ApiError,
  assertSafeApiPath,
  deserializeApiError,
  isSafeReturnTo,
  isSessionExpiredError,
  matchesRouteTemplate,
} from '@repo/api-core';
import type { ApiEndpoint } from '@repo/api-core';

import { SessionExpiryController } from '../session-expiry';
import type { SessionExpiryListener } from '../session-expiry';
import { associateSessionExpiryErrorGeneration } from '../session-expiry/session-expiry-controller';

const defaultTimeoutMs = 15_000;
const sensitiveHeaderNames = new Set([
  'authorization',
  'cookie',
  'proxy-authorization',
  'refresh-token',
  'refreshtoken',
  'set-cookie',
]);

const requestHeaderNames = {
  accept: 'Accept',
  idempotencyKey: 'Idempotency-Key',
  ifMatch: 'If-Match',
  ifNoneMatch: 'If-None-Match',
  requestId: 'X-Request-ID',
} as const;

export interface BrowserRequestHeaders {
  readonly accept?: string;
  readonly idempotencyKey?: string;
  readonly ifMatch?: string;
  readonly ifNoneMatch?: string;
  readonly requestId?: string;
}

export interface ApiRequestOptions {
  readonly signal?: AbortSignal;
  readonly headers?: BrowserRequestHeaders;
  readonly timeoutMs?: number;
}

export type BrowserFetch = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export interface BrowserApiClientOptions {
  /** Must be an origin-relative BFF prefix, for example `/api/gateway`. */
  readonly baseUrl: string;
  readonly defaultTimeoutMs?: number;
  readonly fetch?: BrowserFetch;
  readonly sessionExpiryController?: SessionExpiryController;
  readonly onSessionExpired?: SessionExpiryListener;
  readonly getReturnTo?: () => string | undefined;
}

export interface BrowserApiClient {
  readonly sessionExpiryController: SessionExpiryController;
  request<TInput, TOutput>(
    endpoint: ApiEndpoint<TInput, TOutput>,
    input: TInput,
    options?: ApiRequestOptions,
  ): Promise<TOutput>;
}

/** Creates a credential-cookie-only client. Bearer and refresh token APIs do not exist here. */
export function createBrowserApiClient(options: BrowserApiClientOptions): BrowserApiClient {
  const baseUrl = normalizeBaseUrl(options.baseUrl);
  const resolvedDefaultTimeoutMs = resolveTimeoutMs(options.defaultTimeoutMs ?? defaultTimeoutMs);
  const fetchImplementation = options.fetch ?? globalThis.fetch.bind(globalThis);
  const sessionExpiryController = options.sessionExpiryController ?? new SessionExpiryController();

  if (options.onSessionExpired !== undefined) {
    sessionExpiryController.subscribe(options.onSessionExpired);
  }

  return Object.freeze({
    sessionExpiryController,
    async request<TInput, TOutput>(
      endpoint: ApiEndpoint<TInput, TOutput>,
      input: TInput,
      requestOptions: ApiRequestOptions = {},
    ): Promise<TOutput> {
      const endpointPath = endpoint.path(input);
      assertSafeApiPath(endpointPath);

      if (!matchesRouteTemplate(endpoint.route, endpointPath)) {
        throw new ApiError({
          code: 'ENDPOINT_ROUTE_MISMATCH',
          message: '요청 경로가 등록된 API 규칙과 일치하지 않습니다.',
          status: 500,
          retryable: false,
        });
      }

      const timeoutMs = resolveTimeoutMs(
        requestOptions.timeoutMs ?? endpoint.timeoutMs ?? resolvedDefaultTimeoutMs,
      );
      const headers = buildHeaders(endpoint.responseMode, requestOptions.headers);
      const body = buildRequestBody(endpoint, input, headers);
      const url = joinBaseUrlAndPath(baseUrl, endpointPath);
      const abort = createRequestAbort(requestOptions.signal, timeoutMs);
      const sessionGeneration = sessionExpiryController.generation;
      const unregisterRequest = sessionExpiryController.registerRequest(
        (reason) => abort.abort(reason),
        sessionGeneration,
      );

      try {
        const requestInit: RequestInit = {
          method: endpoint.method,
          credentials: 'same-origin',
          headers,
          signal: abort.signal,
          ...(endpoint.method === 'GET' ? { cache: 'no-store' } : {}),
          ...(body === undefined ? {} : { body }),
        };
        const response = await fetchImplementation(url, requestInit);

        if (abort.timedOut()) {
          throw createTimeoutError();
        }

        if (!response.ok) {
          const error = await parseErrorResponse(response);

          if (isSessionExpiredError(error)) {
            associateSessionExpiryErrorGeneration(error, sessionGeneration);
            await sessionExpiryController.expire(
              {
                error,
                ...resolveSafeReturnTo(options.getReturnTo),
              },
              sessionGeneration,
            );
          }

          throw error;
        }

        return await parseSuccessResponse(endpoint, response);
      } catch (error) {
        if (error instanceof ApiError) {
          throw error;
        }

        if (abort.timedOut()) {
          throw createTimeoutError(error);
        }

        if (requestOptions.signal?.aborted) {
          throw error;
        }

        if (abort.signal.aborted) {
          throw (
            abort.signal.reason ?? new DOMException('The API request was aborted.', 'AbortError')
          );
        }

        throw new ApiError({
          code: 'NETWORK_ERROR',
          message: '네트워크 연결을 확인한 뒤 다시 시도해 주세요.',
          status: 0,
          retryable: true,
          cause: error,
        });
      } finally {
        unregisterRequest();
        abort.cleanup();
      }
    },
  });
}

function normalizeBaseUrl(value: string): string {
  assertSafeApiPath(value);

  if (value.includes('?')) {
    throw new TypeError('Browser API baseUrl cannot contain a query string.');
  }

  return value === '/' ? '' : value.replace(/\/$/, '');
}

function joinBaseUrlAndPath(baseUrl: string, endpointPath: string): string {
  const url = `${baseUrl}${endpointPath}`;
  assertSafeApiPath(url);
  return url;
}

function buildHeaders(
  responseMode: ApiEndpoint<unknown, unknown>['responseMode'],
  source: BrowserRequestHeaders | undefined,
): Headers {
  const headers = new Headers();

  if (source !== undefined) {
    if (!isRecord(source)) {
      throw new TypeError('API request headers must be an object.');
    }

    for (const [propertyName, value] of Object.entries(source)) {
      const isKnownHeader = Object.prototype.hasOwnProperty.call(requestHeaderNames, propertyName);
      const headerName = isKnownHeader
        ? requestHeaderNames[propertyName as keyof typeof requestHeaderNames]
        : undefined;

      if (headerName === undefined) {
        const normalizedName = propertyName.toLowerCase();
        const isSensitive = sensitiveHeaderNames.has(normalizedName);

        throw new ApiError({
          code: isSensitive ? 'SENSITIVE_HEADER' : 'UNSUPPORTED_HEADER',
          message: isSensitive
            ? '인증 헤더는 브라우저에서 설정할 수 없습니다.'
            : '허용되지 않은 요청 헤더입니다.',
          status: 400,
          retryable: false,
        });
      }

      if (typeof value !== 'string' || value.length > 4_096 || hasControlCharacter(value)) {
        throw new ApiError({
          code: 'INVALID_HEADER',
          message: '요청 헤더 값이 올바르지 않습니다.',
          status: 400,
          retryable: false,
        });
      }

      headers.set(headerName, value);
    }
  }

  if (!headers.has('Accept')) {
    headers.set(
      'Accept',
      responseMode === 'blob' ? 'application/octet-stream' : 'application/json',
    );
  }

  return headers;
}

function buildRequestBody<TInput, TOutput>(
  endpoint: ApiEndpoint<TInput, TOutput>,
  input: TInput,
  headers: Headers,
): BodyInit | undefined {
  if (endpoint.requestMode === 'none') {
    return undefined;
  }

  const value = endpoint.body === undefined ? input : endpoint.body(input);

  if (endpoint.requestMode === 'multipart') {
    if (typeof FormData === 'undefined' || !(value instanceof FormData)) {
      throw new ApiError({
        code: 'INVALID_REQUEST_BODY',
        message: '파일 업로드 요청은 FormData를 사용해야 합니다.',
        status: 400,
        retryable: false,
      });
    }

    return value;
  }

  let serialized: string | undefined;

  try {
    serialized = JSON.stringify(value);
  } catch (error) {
    throw new ApiError({
      code: 'INVALID_REQUEST_BODY',
      message: '요청 데이터를 JSON으로 변환할 수 없습니다.',
      status: 400,
      retryable: false,
      cause: error,
    });
  }

  if (serialized === undefined) {
    throw new ApiError({
      code: 'INVALID_REQUEST_BODY',
      message: '요청 데이터를 JSON으로 변환할 수 없습니다.',
      status: 400,
      retryable: false,
    });
  }

  headers.set('Content-Type', 'application/json');
  return serialized;
}

async function parseSuccessResponse<TInput, TOutput>(
  endpoint: ApiEndpoint<TInput, TOutput>,
  response: Response,
): Promise<TOutput> {
  if (endpoint.responseMode === 'no-content' || response.status === 204) {
    return endpoint.parse(undefined);
  }

  if (endpoint.responseMode === 'blob') {
    return endpoint.parse(await response.blob());
  }

  const text = await response.text();

  if (text.length === 0) {
    return endpoint.parse(undefined);
  }

  try {
    return endpoint.parse(JSON.parse(text) as unknown);
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError({
      code: 'INVALID_RESPONSE',
      message: '서버 응답 형식이 올바르지 않습니다.',
      status: 502,
      retryable: false,
      cause: error,
    });
  }
}

async function parseErrorResponse(response: Response): Promise<ApiError> {
  const text = await response.text();
  let payload: unknown;

  try {
    payload = text.length === 0 ? undefined : (JSON.parse(text) as unknown);
  } catch {
    payload = undefined;
  }

  const traceId = response.headers.get('x-trace-id') ?? response.headers.get('x-request-id');
  const retryAfterMs = parseRetryAfter(response.headers.get('retry-after'));

  return deserializeApiError(payload, {
    status: response.status,
    ...(traceId === null ? {} : { traceId }),
    ...(retryAfterMs === undefined ? {} : { retryAfterMs }),
  });
}

function parseRetryAfter(value: string | null): number | undefined {
  if (value === null) {
    return undefined;
  }

  const trimmed = value.trim();
  if (/^\d+$/.test(trimmed)) {
    const milliseconds = Number(trimmed) * 1_000;
    return Number.isSafeInteger(milliseconds) && milliseconds <= 7 * 24 * 60 * 60 * 1_000
      ? milliseconds
      : undefined;
  }

  const timestamp = Date.parse(trimmed);
  if (!Number.isFinite(timestamp)) {
    return undefined;
  }
  const milliseconds = Math.max(0, timestamp - Date.now());
  return milliseconds <= 7 * 24 * 60 * 60 * 1_000 ? milliseconds : undefined;
}

function createRequestAbort(
  callerSignal: AbortSignal | undefined,
  timeoutMs: number,
): {
  readonly signal: AbortSignal;
  readonly abort: (reason?: unknown) => void;
  readonly timedOut: () => boolean;
  readonly cleanup: () => void;
} {
  const controller = new AbortController();
  let didTimeOut = false;

  const handleCallerAbort = () => {
    controller.abort(callerSignal?.reason);
  };

  if (callerSignal?.aborted) {
    handleCallerAbort();
  } else {
    callerSignal?.addEventListener('abort', handleCallerAbort, { once: true });
  }

  const timeout = setTimeout(() => {
    didTimeOut = true;
    controller.abort(new DOMException('The API request timed out.', 'TimeoutError'));
  }, timeoutMs);

  return {
    signal: controller.signal,
    abort: (reason?: unknown) => controller.abort(reason),
    timedOut: () => didTimeOut,
    cleanup: () => {
      clearTimeout(timeout);
      callerSignal?.removeEventListener('abort', handleCallerAbort);
    },
  };
}

function createTimeoutError(cause?: unknown): ApiError {
  return new ApiError({
    code: 'TIMEOUT',
    message: '요청 시간이 초과되었습니다. 다시 시도해 주세요.',
    status: 408,
    retryable: true,
    ...(cause === undefined ? {} : { cause }),
  });
}

function resolveTimeoutMs(value: number): number {
  if (!Number.isInteger(value) || value <= 0 || value > 600_000) {
    throw new RangeError('API request timeoutMs must be an integer from 1 to 600000.');
  }

  return value;
}

function resolveSafeReturnTo(getReturnTo: (() => string | undefined) | undefined): {
  readonly returnTo?: string;
} {
  if (getReturnTo === undefined) {
    return {};
  }

  try {
    const returnTo = getReturnTo();
    return isSafeReturnTo(returnTo) ? { returnTo } : {};
  } catch {
    return {};
  }
}

function hasControlCharacter(value: string): boolean {
  for (const character of value) {
    const codePoint = character.codePointAt(0);

    if (codePoint !== undefined && (codePoint <= 31 || codePoint === 127)) {
      return true;
    }
  }

  return false;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
