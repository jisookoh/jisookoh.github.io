import type { ApiErrorBody } from '@repo/api-core';
import { NextResponse, type NextRequest } from 'next/server';

import { readRequestBody, RequestBodyTooLargeError } from './body';
import {
  clearSessionCookie,
  readSessionCookie,
  resolveSessionCookieConfig,
  setSessionCookie,
  type ResolvedSessionCookieConfig,
  type SessionCookieConfig,
} from './cookie';
import { validateCsrfRequest, type CsrfValidationOptions } from './csrf';
import {
  DEFAULT_GATEWAY_REQUEST_HEADER_ALLOWLIST,
  DEFAULT_GATEWAY_RESPONSE_HEADER_ALLOWLIST,
  hasClientSuppliedCredentialHeader,
  selectGatewayRequestHeaders,
  selectGatewayResponseHeaders,
} from './headers';
import { assertBrowserSafeAuthBody } from './public-body';
import type { RateLimitIdentityResolver } from './rate-limit-identity';
import { assertRateLimitDecision, type RateLimitContext, type RateLimitGuard } from './rate-limit';
import {
  credentialHeaderRejectedResponse,
  csrfErrorResponse,
  internalErrorResponse,
  noContentResponse,
  noStoreJson,
  rateLimitedResponse,
  requestTooLargeResponse,
  sessionExpiredResponse,
} from './response';

const DEFAULT_MAX_BODY_BYTES = 10 * 1024 * 1024;
const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

export interface LoginPortResult<TBody> {
  readonly sessionId: string;
  /** token이 제거된 browser-safe 응답만 허용해야 한다. */
  readonly body: TBody;
  readonly sessionMaxAgeSeconds?: number;
}

export interface VerifiedClientContext {
  readonly clientIdentity: string;
  readonly userAgent?: string;
}

export interface LoginHandlerOptions<TBody> {
  readonly cookie: SessionCookieConfig;
  readonly csrf?: CsrfValidationOptions;
  readonly maxBodyBytes?: number;
  /** 로그인 검증과 body parsing 전에 실행되는 필수 제한기다. */
  readonly rateLimit: RateLimitGuard;
  readonly rateLimitIdentity: RateLimitIdentityResolver;
  readonly login: (
    request: Pick<Request, 'headers' | 'method' | 'url'>,
    body: Uint8Array | undefined,
    client: VerifiedClientContext,
  ) => Promise<LoginPortResult<TBody>>;
  readonly validatePublicBody?: (body: TBody) => void;
}

export interface LogoutHandlerOptions {
  readonly cookie: SessionCookieConfig;
  readonly csrf?: CsrfValidationOptions;
  /** Best-effort revoke가 실패해도 현재 browser의 stateless session cookie를 삭제한다. */
  readonly clearCookieOnError?: boolean;
  readonly logout: (sessionId: string | undefined) => Promise<void>;
}

export interface SessionHandlerResult<TBody> {
  readonly body: TBody;
  readonly authenticated: boolean;
  readonly status?: number;
}

export interface SessionHandlerOptions<TBody> {
  readonly cookie: SessionCookieConfig;
  /** vault 조회 전에 실행되는 필수 제한기다. */
  readonly rateLimit: RateLimitGuard;
  readonly rateLimitIdentity: RateLimitIdentityResolver;
  readonly readSession: (sessionId: string | undefined) => Promise<SessionHandlerResult<TBody>>;
}

export interface GatewayAdapterRequest {
  readonly sessionId?: string;
  readonly method: string;
  readonly path: string;
  readonly headers: Headers;
  readonly body?: Uint8Array;
  readonly signal?: AbortSignal;
  readonly verifiedClient?: VerifiedClientContext;
}

export interface GatewayAdapterResult {
  readonly response: Response;
  readonly sessionExpired: boolean;
  readonly sessionId?: string;
}

export interface GatewayPort {
  handle(request: GatewayAdapterRequest): Promise<GatewayAdapterResult>;
}

export interface GatewayRouteContext {
  readonly params:
    | { readonly path?: readonly string[] | string }
    | Promise<{ readonly path?: readonly string[] | string }>;
}

export interface GatewayHandlerOptions {
  readonly cookie: SessionCookieConfig;
  readonly csrf?: CsrfValidationOptions;
  readonly gateway: GatewayPort;
  readonly maxBodyBytes?: number;
  /** body buffering, vault 조회, upstream 호출 전에 실행되는 필수 제한기다. */
  readonly rateLimit: RateLimitGuard;
  readonly rateLimitIdentity: RateLimitIdentityResolver;
  readonly requestHeaderAllowlist?: readonly string[];
  readonly responseHeaderAllowlist?: readonly string[];
}

export interface GatewayRouteHandlers {
  readonly DELETE: (request: NextRequest, context: GatewayRouteContext) => Promise<NextResponse>;
  readonly GET: (request: NextRequest, context: GatewayRouteContext) => Promise<NextResponse>;
  readonly HEAD: (request: NextRequest, context: GatewayRouteContext) => Promise<NextResponse>;
  readonly OPTIONS: (request: NextRequest, context: GatewayRouteContext) => Promise<NextResponse>;
  readonly PATCH: (request: NextRequest, context: GatewayRouteContext) => Promise<NextResponse>;
  readonly POST: (request: NextRequest, context: GatewayRouteContext) => Promise<NextResponse>;
  readonly PUT: (request: NextRequest, context: GatewayRouteContext) => Promise<NextResponse>;
}

function validateBodyLimit(maxBodyBytes: number): number {
  if (!Number.isSafeInteger(maxBodyBytes) || maxBodyBytes <= 0) {
    throw new Error('maxBodyBytes는 양의 정수여야 합니다.');
  }
  return maxBodyBytes;
}

function sessionIdFromRequest(
  request: NextRequest,
  cookie: ResolvedSessionCookieConfig,
): string | undefined {
  return readSessionCookie(request.cookies, cookie);
}

function isCsrfRejected(request: NextRequest, options: CsrfValidationOptions | undefined): boolean {
  return !validateCsrfRequest(request, options).ok;
}

export function assertGatewaySegments(
  segments: readonly string[] | string | undefined,
): readonly string[] {
  const normalized = typeof segments === 'string' ? [segments] : segments;
  if (!normalized || normalized.length === 0) {
    throw new Error('gateway path가 비어 있습니다.');
  }

  for (const segment of normalized) {
    let candidate = segment;
    for (let decodingPass = 0; decodingPass < 5; decodingPass += 1) {
      if (
        !candidate ||
        candidate === '.' ||
        candidate === '..' ||
        candidate.includes('/') ||
        candidate.includes('\\') ||
        /[\u0000-\u001f\u007f]/u.test(candidate)
      ) {
        throw new Error('gateway path가 올바르지 않습니다.');
      }

      let decoded: string;
      try {
        decoded = decodeURIComponent(candidate);
      } catch {
        throw new Error('gateway path encoding이 올바르지 않습니다.');
      }

      if (decoded === candidate) {
        break;
      }
      candidate = decoded;
    }
  }

  return normalized;
}

function gatewayPath(request: NextRequest, segments: readonly string[]): string {
  const pathname = gatewayPathname(segments);
  return `${pathname}${request.nextUrl.search}`;
}

function gatewayPathname(segments: readonly string[]): string {
  return `/${segments.map((segment) => encodeURIComponent(segment)).join('/')}`;
}

async function checkRateLimit(
  guard: RateLimitGuard,
  context: RateLimitContext,
): Promise<NextResponse<ApiErrorBody> | undefined> {
  const decision = assertRateLimitDecision(await guard.check(context));
  return decision.allowed ? undefined : rateLimitedResponse(decision.retryAfterMs);
}

function toNextResponse(
  response: Response,
  responseHeaderAllowlist: readonly string[],
): NextResponse {
  const status =
    response.status === 204 || response.status === 205 || response.status === 304
      ? response.status
      : response.status || 500;
  return new NextResponse(response.body, {
    status,
    statusText: response.statusText,
    headers: selectGatewayResponseHeaders(response.headers, responseHeaderAllowlist),
  });
}

export function createLoginHandler<TBody>(
  options: LoginHandlerOptions<TBody>,
): (request: NextRequest) => Promise<NextResponse> {
  const cookie = resolveSessionCookieConfig(options.cookie);
  const maxBodyBytes = validateBodyLimit(options.maxBodyBytes ?? DEFAULT_MAX_BODY_BYTES);

  return async (request) => {
    if (isCsrfRejected(request, options.csrf)) {
      return csrfErrorResponse();
    }

    try {
      const sessionId = sessionIdFromRequest(request, cookie);
      const clientIdentity = await options.rateLimitIdentity.resolve(request);
      const limited = await checkRateLimit(options.rateLimit, {
        scope: 'login',
        method: request.method.toUpperCase(),
        resource: '/api/auth/login',
        request,
        clientIdentity,
        ...(sessionId === undefined ? {} : { sessionId }),
      });
      if (limited !== undefined) {
        return limited;
      }

      const body = await readRequestBody(request, maxBodyBytes);
      const result = await options.login(
        request,
        body,
        verifiedClientContext(request, clientIdentity),
      );
      assertBrowserSafeAuthBody(result.body);
      options.validatePublicBody?.(result.body);

      if (result.sessionMaxAgeSeconds !== undefined) {
        validateBodyLimit(result.sessionMaxAgeSeconds);
        if (result.sessionMaxAgeSeconds > cookie.maxAgeSeconds) {
          throw new Error('세션 쿠키 수명은 설정된 최대 수명을 초과할 수 없습니다.');
        }
      }

      const response = noStoreJson(result.body);
      setSessionCookie(response, result.sessionId, cookie, result.sessionMaxAgeSeconds);
      return response;
    } catch (error) {
      if (error instanceof RequestBodyTooLargeError) {
        return requestTooLargeResponse();
      }
      return internalErrorResponse(error);
    }
  };
}

export function createLogoutHandler(
  options: LogoutHandlerOptions,
): (request: NextRequest) => Promise<NextResponse> {
  const cookie = resolveSessionCookieConfig(options.cookie);

  return async (request) => {
    if (isCsrfRejected(request, options.csrf)) {
      return csrfErrorResponse();
    }

    try {
      const sessionId = sessionIdFromRequest(request, cookie);
      await options.logout(sessionId);
    } catch (error) {
      if (options.clearCookieOnError !== true) {
        // Server session 무효화가 확인되지 않았으므로 cookie를 유지해
        // 사용자가 logout을 다시 시도할 수 있게 한다.
        return internalErrorResponse(error);
      }
    }

    const response = noContentResponse();
    clearSessionCookie(response, cookie);
    return response;
  };
}

export function createSessionHandler<TBody>(
  options: SessionHandlerOptions<TBody>,
): (request: NextRequest) => Promise<NextResponse<TBody | ApiErrorBody>> {
  const cookie = resolveSessionCookieConfig(options.cookie);

  return async (request) => {
    try {
      const sessionId = sessionIdFromRequest(request, cookie);
      const clientIdentity = await options.rateLimitIdentity.resolve(request);
      const limited = await checkRateLimit(options.rateLimit, {
        scope: 'session',
        method: request.method.toUpperCase(),
        resource: '/api/auth/session',
        request,
        clientIdentity,
        ...(sessionId === undefined ? {} : { sessionId }),
      });
      if (limited !== undefined) {
        return limited;
      }
      const result = await options.readSession(sessionId);
      // Session checks can finish after a newer login or refresh in another tab.
      // This read-only endpoint must not overwrite or clear that newer cookie.
      return noStoreJson(result.body, { status: result.status ?? 200 });
    } catch (error) {
      return internalErrorResponse(error);
    }
  };
}

export interface LoginRouteHandlers {
  readonly POST: (request: NextRequest) => Promise<NextResponse>;
}

export interface LogoutRouteHandlers {
  readonly POST: (request: NextRequest) => Promise<NextResponse>;
}

export interface SessionRouteHandlers<TBody> {
  readonly GET: (request: NextRequest) => Promise<NextResponse<TBody | ApiErrorBody>>;
}

export function createLoginRouteHandlers<TBody>(
  options: LoginHandlerOptions<TBody>,
): LoginRouteHandlers {
  return { POST: createLoginHandler(options) };
}

export function createLogoutRouteHandlers(options: LogoutHandlerOptions): LogoutRouteHandlers {
  return { POST: createLogoutHandler(options) };
}

export function createSessionRouteHandlers<TBody>(
  options: SessionHandlerOptions<TBody>,
): SessionRouteHandlers<TBody> {
  return { GET: createSessionHandler(options) };
}

export function createGatewayHandlers(options: GatewayHandlerOptions): GatewayRouteHandlers {
  const cookie = resolveSessionCookieConfig(options.cookie);
  const maxBodyBytes = validateBodyLimit(options.maxBodyBytes ?? DEFAULT_MAX_BODY_BYTES);
  const requestHeaderAllowlist =
    options.requestHeaderAllowlist ?? DEFAULT_GATEWAY_REQUEST_HEADER_ALLOWLIST;
  const responseHeaderAllowlist =
    options.responseHeaderAllowlist ?? DEFAULT_GATEWAY_RESPONSE_HEADER_ALLOWLIST;

  const handle = async (
    request: NextRequest,
    context: GatewayRouteContext,
  ): Promise<NextResponse> => {
    if (!SAFE_METHODS.has(request.method.toUpperCase()) && isCsrfRejected(request, options.csrf)) {
      return csrfErrorResponse();
    }

    if (hasClientSuppliedCredentialHeader(request.headers)) {
      return credentialHeaderRejectedResponse();
    }

    try {
      const segments = assertGatewaySegments((await context.params).path);
      const sessionId = sessionIdFromRequest(request, cookie);
      const clientIdentity = await options.rateLimitIdentity.resolve(request);
      const limited = await checkRateLimit(options.rateLimit, {
        scope: 'gateway',
        method: request.method.toUpperCase(),
        resource: `/api/gateway${gatewayPathname(segments)}`,
        request,
        clientIdentity,
        ...(sessionId === undefined ? {} : { sessionId }),
      });
      if (limited !== undefined) {
        return limited;
      }

      const body = SAFE_METHODS.has(request.method.toUpperCase())
        ? undefined
        : await readRequestBody(request, maxBodyBytes);
      const gatewayRequest: GatewayAdapterRequest = {
        method: request.method,
        path: gatewayPath(request, segments),
        headers: selectGatewayRequestHeaders(request.headers, requestHeaderAllowlist),
        ...(body === undefined ? {} : { body }),
        signal: request.signal,
        verifiedClient: verifiedClientContext(request, clientIdentity),
        ...(sessionId === undefined ? {} : { sessionId }),
      };
      const result = await options.gateway.handle(gatewayRequest);

      if (result.sessionExpired) {
        const response =
          result.response.status === 401
            ? toNextResponse(result.response, responseHeaderAllowlist)
            : sessionExpiredResponse();
        clearSessionCookie(response, cookie);
        return response;
      }

      const response = toNextResponse(result.response, responseHeaderAllowlist);
      if (result.sessionId !== undefined && result.sessionId !== sessionId) {
        setSessionCookie(response, result.sessionId, cookie);
      }
      return response;
    } catch (error) {
      if (error instanceof RequestBodyTooLargeError) {
        return requestTooLargeResponse();
      }
      return internalErrorResponse(error);
    }
  };

  return {
    DELETE: handle,
    GET: handle,
    HEAD: handle,
    OPTIONS: handle,
    PATCH: handle,
    POST: handle,
    PUT: handle,
  };
}

function verifiedClientContext(
  request: Pick<Request, 'headers'>,
  clientIdentity: string,
): VerifiedClientContext {
  const userAgent = normalizeUserAgent(request.headers.get('user-agent'));
  return {
    clientIdentity,
    ...(userAgent === undefined ? {} : { userAgent }),
  };
}

function normalizeUserAgent(value: string | null): string | undefined {
  const normalized = value?.replace(/\s+/gu, ' ').trim();
  return normalized === undefined || normalized.length === 0 ? undefined : normalized.slice(0, 512);
}
