import { ApiError, isApiErrorBody, type ApiErrorBody } from '@repo/api-core';
import { NextResponse } from 'next/server';

const DEFAULT_ERROR_MESSAGE = '요청을 처리하지 못했습니다.';

function apiErrorBody(error: ApiError): ApiErrorBody {
  return error.toBody();
}

export function noStoreJson<T>(body: T, init: ResponseInit = {}): NextResponse<T> {
  const headers = new Headers(init.headers);
  headers.set('cache-control', 'no-store');
  headers.set('pragma', 'no-cache');
  return NextResponse.json(body, { ...init, headers });
}

export function noContentResponse(status = 204): NextResponse {
  return new NextResponse(null, {
    status,
    headers: {
      'cache-control': 'no-store',
      pragma: 'no-cache',
    },
  });
}

export function csrfErrorResponse(): NextResponse<ApiErrorBody> {
  return noStoreJson(
    {
      error: {
        code: 'CSRF_REJECTED',
        message: '요청 출처를 확인할 수 없습니다.',
        status: 403,
        retryable: false,
      },
    },
    { status: 403 },
  );
}

export function requestTooLargeResponse(): NextResponse<ApiErrorBody> {
  return noStoreJson(
    {
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: '요청 데이터의 크기가 허용 범위를 초과했습니다.',
        status: 413,
        retryable: false,
      },
    },
    { status: 413 },
  );
}

export function rateLimitedResponse(retryAfterMs: number): NextResponse<ApiErrorBody> {
  const error = new ApiError({
    code: 'RATE_LIMITED',
    message: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
    status: 429,
    retryable: true,
    retryAfterMs,
  });

  return noStoreJson(error.toBody(), {
    status: 429,
    headers: { 'retry-after': String(Math.max(1, Math.ceil(retryAfterMs / 1_000))) },
  });
}

export function credentialHeaderRejectedResponse(): NextResponse<ApiErrorBody> {
  return noStoreJson(
    {
      error: {
        code: 'SENSITIVE_HEADER_REJECTED',
        message: '허용되지 않은 인증 헤더가 포함되어 있습니다.',
        status: 400,
        retryable: false,
      },
    },
    { status: 400 },
  );
}

export function sessionExpiredResponse(): NextResponse<ApiErrorBody> {
  return noStoreJson(
    {
      error: {
        code: 'SESSION_EXPIRED',
        message: '로그인 세션이 만료되었습니다. 다시 로그인해 주세요.',
        status: 401,
        retryable: false,
      },
    },
    { status: 401 },
  );
}

export function internalErrorResponse(error: unknown): NextResponse<ApiErrorBody> {
  if (error instanceof ApiError) {
    return noStoreJson(apiErrorBody(error), { status: error.status === 0 ? 500 : error.status });
  }

  if (isApiErrorBody(error)) {
    return noStoreJson(error, { status: error.error.status });
  }

  return noStoreJson(
    {
      error: {
        code: 'INTERNAL_ERROR',
        message: DEFAULT_ERROR_MESSAGE,
        status: 500,
        retryable: true,
      },
    },
    { status: 500 },
  );
}
