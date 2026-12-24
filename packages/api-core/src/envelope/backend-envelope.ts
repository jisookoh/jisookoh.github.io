import type { RuntimeSchema } from '../endpoint';
import { parseWithRuntimeSchema } from '../endpoint';
import { ApiError, getDefaultApiErrorMessage, isRetryableStatus } from '../error';

export interface BackendEnvelope {
  readonly code: number | string | undefined;
  readonly httpStatusCode: number | undefined;
  readonly result: unknown;
  readonly message: string | undefined;
  readonly error: unknown;
  readonly errors: unknown;
  readonly success: boolean | undefined;
}

export interface UnwrapBackendEnvelopeOptions {
  readonly successCode?: number | string;
  readonly statusForError?: (envelope: BackendEnvelope) => number | undefined;
  readonly codeForError?: (envelope: BackendEnvelope) => string | undefined;
  readonly messageForError?: (envelope: BackendEnvelope) => string | undefined;
  readonly fieldErrorsForError?: (
    envelope: BackendEnvelope,
  ) => Readonly<Record<string, readonly string[]>> | undefined;
  readonly retryableForError?: (envelope: BackendEnvelope) => boolean;
}

export function parseBackendEnvelope(value: unknown): BackendEnvelope {
  if (!isRecord(value) || !hasEnvelopeProperty(value)) {
    throw invalidEnvelopeError();
  }

  return {
    code: normalizeBusinessCode(value.code),
    httpStatusCode: normalizeHttpStatus(value.httpStatusCode),
    result: value.result,
    message: normalizeEnvelopeMessage(value.message),
    error: value.error,
    errors: value.errors,
    success: typeof value.success === 'boolean' ? value.success : undefined,
  };
}

/** Unwraps the backend transport envelope and returns only schema-checked domain data. */
export function unwrapBackendEnvelope<T>(
  value: unknown,
  schema: RuntimeSchema<T>,
  options: UnwrapBackendEnvelopeOptions = {},
): T {
  const envelope = parseBackendEnvelope(value);
  const successCode = String(options.successCode ?? 2000);
  const isSuccessful =
    (envelope.code !== undefined && String(envelope.code) === successCode) ||
    (envelope.code === undefined && envelope.success === true);

  if (!isSuccessful) {
    throw createBackendEnvelopeError(envelope, options);
  }

  return parseWithRuntimeSchema(schema, envelope.result);
}

function createBackendEnvelopeError(
  envelope: BackendEnvelope,
  options: UnwrapBackendEnvelopeOptions,
): ApiError {
  const callbackStatus = options.statusForError?.(envelope);
  const status = resolveErrorStatus(callbackStatus, envelope);
  const resolvedMessage = options.messageForError?.(envelope);
  const fieldErrors = parseFieldErrors(options.fieldErrorsForError?.(envelope));
  const mappedCode = options.codeForError?.(envelope);
  const code =
    normalizeErrorCode(mappedCode) ?? normalizeErrorCode(envelope.code) ?? 'UPSTREAM_ERROR';

  return new ApiError({
    code,
    message: resolvedMessage ?? getDefaultApiErrorMessage(status),
    status,
    retryable: options.retryableForError?.(envelope) ?? isRetryableStatus(status),
    ...(fieldErrors === undefined ? {} : { fieldErrors }),
  });
}

function resolveErrorStatus(callbackStatus: number | undefined, envelope: BackendEnvelope): number {
  if (callbackStatus !== undefined) {
    const normalizedCallbackStatus = normalizeHttpStatus(callbackStatus);

    if (normalizedCallbackStatus === undefined || isSuccessStatus(normalizedCallbackStatus)) {
      throw new TypeError('statusForError must return a non-2xx HTTP status.');
    }

    return normalizedCallbackStatus;
  }

  if (envelope.httpStatusCode !== undefined && !isSuccessStatus(envelope.httpStatusCode)) {
    return envelope.httpStatusCode;
  }

  return (
    inferStatusFromBusinessCode(envelope.code) ?? inferFallbackBusinessErrorStatus(envelope.code)
  );
}

function invalidEnvelopeError(): ApiError {
  return new ApiError({
    code: 'INVALID_RESPONSE',
    message: '서버 응답 형식이 올바르지 않습니다.',
    status: 502,
    retryable: false,
  });
}

function hasEnvelopeProperty(value: Readonly<Record<string, unknown>>): boolean {
  return (
    'code' in value ||
    'httpStatusCode' in value ||
    'result' in value ||
    'message' in value ||
    'error' in value ||
    'errors' in value ||
    'success' in value
  );
}

function normalizeBusinessCode(value: unknown): number | string | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string') {
    const normalized = value.trim();
    return normalized.length > 0 && normalized.length <= 100 ? normalized : undefined;
  }

  return undefined;
}

function normalizeHttpStatus(value: unknown): number | undefined {
  const numericValue =
    typeof value === 'string' && /^\d{3}$/.test(value.trim()) ? Number(value) : value;

  if (
    typeof numericValue === 'number' &&
    Number.isInteger(numericValue) &&
    numericValue >= 100 &&
    numericValue <= 599
  ) {
    return numericValue;
  }

  return undefined;
}

function inferStatusFromBusinessCode(code: number | string | undefined): number | undefined {
  if (code === undefined) {
    return undefined;
  }

  const normalized = String(code);

  if (/^[1-5]\d{2}$/.test(normalized)) {
    const status = Number(normalized);
    return isSuccessStatus(status) ? undefined : status;
  }

  if (/^[1-5]\d{3}$/.test(normalized)) {
    const status = Number(normalized.slice(0, 3));
    return isSuccessStatus(status) ? undefined : status;
  }

  return undefined;
}

function inferFallbackBusinessErrorStatus(code: number | string | undefined): number {
  if (code !== undefined && /^[24]\d{3}$/.test(String(code))) {
    return 400;
  }

  return 502;
}

function isSuccessStatus(status: number): boolean {
  return status >= 200 && status <= 299;
}

function normalizeErrorCode(value: unknown): string | undefined {
  if (typeof value !== 'string' && typeof value !== 'number') {
    return undefined;
  }

  const normalized = String(value).trim();

  if (
    normalized.length === 0 ||
    normalized.length > 100 ||
    !/^[A-Za-z0-9_.:-]+$/.test(normalized)
  ) {
    return undefined;
  }

  return normalized;
}

function normalizeEnvelopeMessage(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalized = value.replace(/\s+/g, ' ').trim();
  return normalized.length > 0 ? normalized.slice(0, 500) : undefined;
}

function parseFieldErrors(value: unknown): Readonly<Record<string, readonly string[]>> | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const fieldErrors = Object.create(null) as Record<string, readonly string[]>;

  for (const [field, messages] of Object.entries(value)) {
    if (!/^[A-Za-z0-9_.\[\]-]{1,100}$/.test(field) || !Array.isArray(messages)) {
      return undefined;
    }

    const safeMessages: string[] = [];

    for (const message of messages) {
      const normalized = normalizeEnvelopeMessage(message);

      if (normalized === undefined) {
        return undefined;
      }

      safeMessages.push(normalized);
    }

    fieldErrors[field] = Object.freeze(safeMessages.slice(0, 10));
  }

  return Object.freeze(fieldErrors);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
