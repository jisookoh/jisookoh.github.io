import {
  ApiError,
  getDefaultApiErrorCode,
  unwrapBackendEnvelope,
  type BackendEnvelope,
  type RuntimeSchema,
  type UnwrapBackendEnvelopeOptions,
} from '@repo/api-core';

import { errorMessageKeys } from './error-message-keys';

export type ErrorTranslator = { (key: string): string; has: (key: string) => boolean };
export type ResolvedErrorMessage = { readonly key: string };

const backendKeys = new Set(Object.values(errorMessageKeys).flatMap(Object.values));
const fallbackKeys: Readonly<Record<string, string>> = {
  NETWORK_ERROR: 'network',
  BAD_REQUEST: 'badRequest',
  AUTH_REQUIRED: 'authRequired',
  SESSION_EXPIRED: 'sessionExpired',
  FORBIDDEN: 'forbidden',
  NOT_FOUND: 'notFound',
  API_ROUTE_NOT_ALLOWED: 'notFound',
  TIMEOUT: 'timeout',
  UPSTREAM_TIMEOUT: 'timeout',
  REQUEST_ABORTED: 'timeout',
  CONFLICT: 'conflict',
  PAYLOAD_TOO_LARGE: 'payloadTooLarge',
  VALIDATION_ERROR: 'validation',
  RATE_LIMITED: 'rateLimited',
  INTERNAL_ERROR: 'internal',
  UPSTREAM_ERROR: 'internal',
  UPSTREAM_UNAVAILABLE: 'internal',
  AUTH_UPSTREAM_ERROR: 'internal',
  AUTH_REFRESH_FAILED: 'internal',
  UPSTREAM_RESPONSE_TOO_LARGE: 'invalidResponse',
  INVALID_RESPONSE: 'invalidResponse',
  AUTH_REFRESH_UNAVAILABLE: 'refreshUnavailable',
  AUTH_RETRY_UNSAFE: 'retryUnsafe',
  AUTH_SESSION_CHANGED: 'sessionExpired',
  CSRF_REJECTED: 'forbidden',
};

/** Resolve only known keys; never display a backend's raw message or arbitrary details. */
export function resolveErrorMessage(error: unknown): ResolvedErrorMessage {
  const payload = getPayload(error);
  const code = readCode(payload?.code);
  const message = readMessage(payload);
  const backendKey = getBackendKey(code, message);

  const detailsKey = isRecord(payload?.details) ? payload.details.messageKey : undefined;
  if (typeof detailsKey === 'string' && backendKeys.has(detailsKey)) {
    return { key: `errors.${detailsKey}` };
  }

  if (backendKey) return { key: `errors.${backendKey}` };

  if (code && Object.hasOwn(fallbackKeys, code)) return { key: `apiErrors.${fallbackKeys[code]}` };

  const status =
    readStatus(payload?.status) ?? readStatus(payload?.httpStatusCode) ?? readResponseStatus(error);
  const defaultCode = status === undefined ? undefined : getDefaultApiErrorCode(status);
  const fallback = defaultCode === undefined ? undefined : fallbackKeys[defaultCode];

  return { key: `apiErrors.${fallback ?? 'requestFailed'}` };
}

export function translateErrorMessage(error: unknown, t: ErrorTranslator): string {
  const { key } = resolveErrorMessage(error);
  return t(t.has(key) ? key : 'apiErrors.requestFailed');
}

/**
 * Resolve the backend's code/message pair to a known translation key.
 */
export function getBackendErrorTranslationKey(envelope: BackendEnvelope): string | undefined {
  return getBackendKey(readCode(envelope.code), readMessage(envelope));
}

/** Preserve a known message key across BFF serialization, including keys over 100 characters. */
export function unwrapLocalizedBackendEnvelope<T>(
  value: unknown,
  schema: RuntimeSchema<T>,
  options: UnwrapBackendEnvelopeOptions = {},
): T {
  try {
    return unwrapBackendEnvelope(value, schema, options);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    const payload = getPayload(value);
    const messageKey = getBackendKey(readCode(payload?.code), readMessage(payload));
    if (!messageKey) throw error;
    throw new ApiError({
      code: error.code,
      status: error.status,
      retryable: error.retryable,
      ...(error.fieldErrors === undefined ? {} : { fieldErrors: error.fieldErrors }),
      ...(error.traceId === undefined ? {} : { traceId: error.traceId }),
      ...(error.retryAfterMs === undefined ? {} : { retryAfterMs: error.retryAfterMs }),
      message: error.message,
      details: { messageKey },
      cause: error,
    });
  }
}

function getBackendKey(code: string | undefined, message: string | undefined): string | undefined {
  if (code && backendKeys.has(code)) return code;
  if (!code || !message) return undefined;
  const mapping = Object.hasOwn(errorMessageKeys, code) ? errorMessageKeys[code] : undefined;
  if (!mapping) return undefined;
  const normalized = message.trim();
  return ownValue(mapping, normalized) ?? ownValue(mapping, normalized.toUpperCase());
}

function ownValue(record: Readonly<Record<string, string>>, key: string): string | undefined {
  return Object.hasOwn(record, key) ? record[key] : undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getPayload(error: unknown): Record<string, unknown> | undefined {
  if (error instanceof ApiError)
    return {
      code: error.code,
      message: error.message,
      status: error.status,
      details: error.details,
    };
  if (!isRecord(error)) return undefined;
  if (isRecord(error.response) && isRecord(error.response.data))
    return getPayload(error.response.data);
  if (isRecord(error.error)) return error.error;
  return error;
}

function readCode(value: unknown): string | undefined {
  return typeof value === 'string' || (typeof value === 'number' && Number.isFinite(value))
    ? String(value).trim()
    : undefined;
}

function readStatus(value: unknown): number | undefined {
  return typeof value === 'number' &&
    Number.isInteger(value) &&
    (value === 0 || (value >= 400 && value <= 599))
    ? value
    : undefined;
}

function readResponseStatus(error: unknown): number | undefined {
  return isRecord(error) && isRecord(error.response)
    ? readStatus(error.response.status)
    : undefined;
}

function readMessage(payload: object | undefined): string | undefined {
  if (!isRecord(payload)) return undefined;
  if (typeof payload.message === 'string') return payload.message;
  if (typeof payload.error === 'string') return payload.error;
  if (Array.isArray(payload.errors) && typeof payload.errors[0] === 'string')
    return payload.errors[0];
  return undefined;
}
