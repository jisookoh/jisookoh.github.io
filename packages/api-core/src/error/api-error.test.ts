import { describe, expect, it } from 'vitest';

import {
  ApiError,
  deserializeApiError,
  isApiErrorBody,
  isSessionExpiredError,
  serializeApiError,
} from './api-error';

describe('ApiError', () => {
  it('round-trips the public error fields', () => {
    const source = new ApiError({
      code: 'VALIDATION_ERROR',
      message: '입력값을 확인해 주세요.',
      status: 422,
      retryable: false,
      fieldErrors: { email: ['이메일을 확인해 주세요.'] },
      traceId: 'request-123',
      retryAfterMs: 2_000,
      details: { limit: 20 },
    });
    const body = serializeApiError(source);
    const restored = deserializeApiError(body);

    expect(isApiErrorBody(body)).toBe(true);
    expect(restored).toMatchObject({
      code: source.code,
      message: source.message,
      status: source.status,
      retryable: false,
      traceId: 'request-123',
      retryAfterMs: 2_000,
      fieldErrors: { email: ['이메일을 확인해 주세요.'] },
    });
  });

  it('uses a Korean fallback for malformed response data', () => {
    const error = deserializeApiError(
      { error: { message: '<internal stack>', status: 'wrong' } },
      { status: 500 },
    );

    expect(error.code).toBe('INTERNAL_ERROR');
    expect(error.message).toBe('서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    expect(error.message).not.toContain('internal');
  });

  it('classifies only standardized authentication codes as session expiry', () => {
    expect(isSessionExpiredError(new ApiError({ code: 'SESSION_EXPIRED', status: 401 }))).toBe(
      true,
    );
    expect(isSessionExpiredError(new ApiError({ code: 'FORBIDDEN', status: 403 }))).toBe(false);
    expect(isSessionExpiredError(new ApiError({ code: 'SOME_401', status: 401 }))).toBe(false);
  });

  it('does not allow a successful HTTP status for an error', () => {
    expect(() => new ApiError({ code: 'BROKEN_ERROR', status: 200 })).toThrow(TypeError);
  });

  it('normalizes field errors without prototype pollution', () => {
    const fieldErrors = JSON.parse('{"__proto__":["입력값을 확인해 주세요."]}') as unknown;
    const error = deserializeApiError({
      error: {
        code: 'VALIDATION_ERROR',
        message: '입력값을 확인해 주세요.',
        status: 422,
        retryable: false,
        fieldErrors,
      },
    });

    expect(Object.getPrototypeOf(error.fieldErrors)).toBeNull();
    expect(Object.hasOwn(error.fieldErrors ?? {}, '__proto__')).toBe(true);
    expect(Reflect.get(Object.prototype, 'polluted')).toBeUndefined();
  });
});
