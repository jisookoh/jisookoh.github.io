export interface ApiErrorBody {
  readonly error: {
    readonly code: string;
    readonly message: string;
    readonly status: number;
    readonly fieldErrors?: Readonly<Record<string, readonly string[]>>;
    readonly retryable: boolean;
    readonly traceId?: string;
    readonly retryAfterMs?: number;
    readonly details?: unknown;
  };
}

export interface ApiErrorOptions {
  readonly code: string;
  readonly message?: string;
  readonly status: number;
  readonly fieldErrors?: Readonly<Record<string, readonly string[]>>;
  readonly retryable?: boolean;
  readonly traceId?: string;
  readonly retryAfterMs?: number;
  readonly details?: unknown;
  readonly cause?: unknown;
}

export interface DeserializeApiErrorFallback {
  readonly code?: string;
  readonly message?: string;
  readonly status?: number;
  readonly retryable?: boolean;
  readonly traceId?: string;
  readonly retryAfterMs?: number;
  readonly cause?: unknown;
}

const sessionExpiredCodes = new Set(['AUTH_REQUIRED', 'SESSION_EXPIRED']);

/** A transport-safe error shared by the BFF, browser client, and React Query. */
export class ApiError extends Error {
  readonly code: string;
  readonly status: number;
  readonly fieldErrors: Readonly<Record<string, readonly string[]>> | undefined;
  readonly retryable: boolean;
  readonly traceId: string | undefined;
  readonly retryAfterMs: number | undefined;
  readonly details: unknown;

  constructor(options: ApiErrorOptions) {
    const status = assertStatus(options.status);
    const code = normalizeCode(options.code, getDefaultApiErrorCode(status));
    const message = normalizeMessage(options.message, getDefaultApiErrorMessage(status));

    super(message);

    if ('cause' in options) {
      Object.defineProperty(this, 'cause', {
        configurable: true,
        value: options.cause,
        writable: true,
      });
    }

    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.retryable = options.retryable ?? isRetryableStatus(status);
    this.fieldErrors = normalizeFieldErrors(options.fieldErrors);
    this.traceId = normalizeTraceId(options.traceId);
    this.retryAfterMs = normalizeRetryAfterMs(options.retryAfterMs);
    this.details = options.details;
  }

  toBody(): ApiErrorBody {
    return serializeApiError(this);
  }

  toJSON(): ApiErrorBody {
    return this.toBody();
  }
}

export function serializeApiError(error: ApiError): ApiErrorBody {
  return {
    error: {
      code: error.code,
      message: error.message,
      status: error.status,
      retryable: error.retryable,
      ...(error.fieldErrors === undefined ? {} : { fieldErrors: error.fieldErrors }),
      ...(error.traceId === undefined ? {} : { traceId: error.traceId }),
      ...(error.retryAfterMs === undefined ? {} : { retryAfterMs: error.retryAfterMs }),
      ...(error.details === undefined ? {} : { details: error.details }),
    },
  };
}

/**
 * Parses only the public ApiError wire format. Malformed or non-standard payloads
 * are replaced with a Korean fallback and are never reflected verbatim.
 */
export function deserializeApiError(
  value: unknown,
  fallback: DeserializeApiErrorFallback = {},
): ApiError {
  const fallbackStatus = normalizeStatus(fallback.status) ?? 500;

  if (!isRecord(value) || !isRecord(value.error)) {
    return createFallbackError(fallbackStatus, fallback);
  }

  const payload = value.error;
  const payloadStatus = normalizeStatus(payload.status);
  const payloadCode = normalizeOptionalCode(payload.code);
  const payloadMessage = normalizeOptionalMessage(payload.message);

  if (
    payloadStatus === undefined ||
    payloadCode === undefined ||
    payloadMessage === undefined ||
    typeof payload.retryable !== 'boolean'
  ) {
    return createFallbackError(fallbackStatus, fallback);
  }

  const status = payloadStatus;
  const code = payloadCode;
  const message = payloadMessage;
  const retryable = payload.retryable;
  const traceId = normalizeTraceId(payload.traceId) ?? normalizeTraceId(fallback.traceId);
  const retryAfterMs =
    normalizeRetryAfterMs(payload.retryAfterMs) ?? normalizeRetryAfterMs(fallback.retryAfterMs);
  const fieldErrors = normalizeFieldErrors(payload.fieldErrors);

  return new ApiError({
    code,
    status,
    message,
    retryable,
    ...(traceId === undefined ? {} : { traceId }),
    ...(retryAfterMs === undefined ? {} : { retryAfterMs }),
    ...(fieldErrors === undefined ? {} : { fieldErrors }),
    ...('details' in payload ? { details: payload.details } : {}),
    ...('cause' in fallback ? { cause: fallback.cause } : {}),
  });
}

export function isApiError(value: unknown): value is ApiError {
  return value instanceof ApiError;
}

export function isApiErrorBody(value: unknown): value is ApiErrorBody {
  if (!isRecord(value) || !isRecord(value.error)) {
    return false;
  }

  const { error } = value;

  return (
    normalizeOptionalCode(error.code) !== undefined &&
    normalizeOptionalMessage(error.message) !== undefined &&
    normalizeStatus(error.status) !== undefined &&
    typeof error.retryable === 'boolean' &&
    (error.fieldErrors === undefined || normalizeFieldErrors(error.fieldErrors) !== undefined) &&
    (error.traceId === undefined || normalizeTraceId(error.traceId) !== undefined) &&
    (error.retryAfterMs === undefined || normalizeRetryAfterMs(error.retryAfterMs) !== undefined)
  );
}

export function isSessionExpiredError(error: unknown): error is ApiError {
  return error instanceof ApiError && sessionExpiredCodes.has(error.code);
}

export function getDefaultApiErrorCode(status: number): string {
  switch (status) {
    case 0:
      return 'NETWORK_ERROR';
    case 400:
      return 'BAD_REQUEST';
    case 401:
      return 'AUTH_REQUIRED';
    case 403:
      return 'FORBIDDEN';
    case 404:
      return 'NOT_FOUND';
    case 408:
      return 'TIMEOUT';
    case 409:
      return 'CONFLICT';
    case 413:
      return 'PAYLOAD_TOO_LARGE';
    case 422:
      return 'VALIDATION_ERROR';
    case 429:
      return 'RATE_LIMITED';
    default:
      return status >= 500 ? 'INTERNAL_ERROR' : 'REQUEST_FAILED';
  }
}

export function getDefaultApiErrorMessage(status: number): string {
  switch (status) {
    case 0:
      return '네트워크 연결을 확인한 뒤 다시 시도해 주세요.';
    case 400:
      return '요청 내용을 확인해 주세요.';
    case 401:
      return '로그인이 필요하거나 세션이 만료되었습니다.';
    case 403:
      return '이 작업을 수행할 권한이 없습니다.';
    case 404:
      return '요청한 정보를 찾을 수 없습니다.';
    case 408:
      return '요청 시간이 초과되었습니다. 다시 시도해 주세요.';
    case 409:
      return '현재 상태와 요청이 충돌합니다.';
    case 413:
      return '전송할 데이터의 크기가 너무 큽니다.';
    case 422:
      return '입력한 내용을 확인해 주세요.';
    case 429:
      return '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.';
    default:
      return status >= 500
        ? '서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.'
        : '요청을 처리하지 못했습니다.';
  }
}

export function isRetryableStatus(status: number): boolean {
  return status === 0 || status === 408 || status === 429 || status >= 500;
}

function createFallbackError(status: number, fallback: DeserializeApiErrorFallback): ApiError {
  return new ApiError({
    code: fallback.code ?? getDefaultApiErrorCode(status),
    status,
    ...(fallback.message === undefined ? {} : { message: fallback.message }),
    ...(fallback.retryable === undefined ? {} : { retryable: fallback.retryable }),
    ...(fallback.traceId === undefined ? {} : { traceId: fallback.traceId }),
    ...(fallback.retryAfterMs === undefined ? {} : { retryAfterMs: fallback.retryAfterMs }),
    ...('cause' in fallback ? { cause: fallback.cause } : {}),
  });
}

function assertStatus(value: number): number {
  const status = normalizeStatus(value);

  if (status === undefined) {
    throw new TypeError('ApiError status must be 0 or an HTTP error status from 400 to 599.');
  }

  return status;
}

function normalizeStatus(value: unknown): number | undefined {
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    return undefined;
  }

  if (value === 0 || (value >= 400 && value <= 599)) {
    return value;
  }

  return undefined;
}

function normalizeCode(value: unknown, fallback: string): string {
  return normalizeOptionalCode(value) ?? fallback;
}

function normalizeOptionalCode(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.trim();

  if (
    normalized.length === 0 ||
    normalized.length > 100 ||
    !/^[A-Za-z0-9_.:-]+$/.test(normalized)
  ) {
    return undefined;
  }

  return normalized;
}

function normalizeMessage(value: unknown, fallback: string): string {
  return normalizeOptionalMessage(value) ?? fallback;
}

function normalizeOptionalMessage(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.replace(/\s+/g, ' ').trim();

  if (normalized.length === 0) {
    return undefined;
  }

  return normalized.slice(0, 500);
}

function normalizeTraceId(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.trim();

  if (
    normalized.length === 0 ||
    normalized.length > 128 ||
    !/^[A-Za-z0-9_.:-]+$/.test(normalized)
  ) {
    return undefined;
  }

  return normalized;
}

function normalizeRetryAfterMs(value: unknown): number | undefined {
  if (
    typeof value !== 'number' ||
    !Number.isSafeInteger(value) ||
    value < 0 ||
    value > 7 * 24 * 60 * 60 * 1_000
  ) {
    return undefined;
  }

  return value;
}

function normalizeFieldErrors(
  value: unknown,
): Readonly<Record<string, readonly string[]>> | undefined {
  if (value === undefined) {
    return undefined;
  }

  if (!isRecord(value)) {
    return undefined;
  }

  const normalized = Object.create(null) as Record<string, readonly string[]>;

  for (const [field, messages] of Object.entries(value)) {
    if (!/^[A-Za-z0-9_.\[\]-]{1,100}$/.test(field) || !Array.isArray(messages)) {
      return undefined;
    }

    const safeMessages = messages
      .map(normalizeOptionalMessage)
      .filter((message): message is string => message !== undefined)
      .slice(0, 10);

    if (safeMessages.length !== messages.length) {
      return undefined;
    }

    normalized[field] = Object.freeze(safeMessages);
  }

  return Object.freeze(normalized);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
