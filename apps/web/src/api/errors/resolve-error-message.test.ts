import { ApiError, deserializeApiError, serializeApiError } from '@repo/api-core';
import { describe, expect, it } from 'vitest';

import {
  resolveErrorMessage,
  translateErrorMessage,
  unwrapLocalizedBackendEnvelope,
} from './resolve-error-message';

describe('localized API errors', () => {
  it('maps backend code/message pairs, including case-insensitive identifiers', () => {
    expect(resolveErrorMessage({ code: 4014, message: 'Invalid ID or Password' }).key).toBe(
      'errors.4014.INVALID_ID_OR_PASSWORD',
    );
    expect(resolveErrorMessage({ code: '2042', error: 'not_admin' }).key).toBe(
      'errors.2042.NOT_ADMIN',
    );
    expect(
      resolveErrorMessage({
        response: { data: { code: 4091, errors: ['GAME_MONEY_INSUFFICIENT'] } },
      }).key,
    ).toBe('errors.4091.GAME_MONEY_INSUFFICIENT');
  });

  it('supports safe wire errors and symbolic BFF codes', () => {
    expect(resolveErrorMessage(new ApiError({ code: 'RATE_LIMITED', status: 429 })).key).toBe(
      'apiErrors.rateLimited',
    );
    expect(resolveErrorMessage({ error: { code: '4014.FAILED_LOGIN', status: 401 } }).key).toBe(
      'errors.4014.FAILED_LOGIN',
    );
    expect(resolveErrorMessage({ response: { status: 403, data: {} } }).key).toBe(
      'apiErrors.forbidden',
    );
  });

  it('does not reflect raw backend messages or accept prototype keys', () => {
    for (const value of [
      null,
      'raw',
      { code: '__proto__', message: 'constructor' },
      new Error('secret'),
      { code: 2042, message: 'internal secret' },
    ]) {
      expect(resolveErrorMessage(value).key).toBe('apiErrors.requestFailed');
    }
    const t = Object.assign((key: string) => key, { has: () => false });
    expect(translateErrorMessage({ code: 4014, message: 'FAILED_LOGIN' }, t)).toBe(
      'apiErrors.requestFailed',
    );
  });

  it('preserves long known backend keys across BFF serialization without exposing raw payloads', () => {
    const message =
      'The advertisement maximum quantity(max limit) of an order cannot be less than minimum quantity(min limit).';
    try {
      unwrapLocalizedBackendEnvelope(
        { code: 2042, message, result: { token: 'secret' } },
        { safeParse: () => ({ success: true, data: undefined }) },
      );
      expect.fail('expected ApiError');
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError);
      if (!(error instanceof ApiError)) throw error;
      const browserError = deserializeApiError(serializeApiError(error));
      expect(resolveErrorMessage(browserError).key).toBe(
        'errors.2042.THE_ADVERTISEMENT_MAXIMUM_QUANTITY_MAX_LIMIT_OF_AN_ORDER_CANNOT_BE_LESS_THAN_MINIMUM_QUANTITY_MIN_LIMIT',
      );
      expect(browserError.code).toBe('2042');
      expect(JSON.stringify(browserError)).not.toContain('secret');
      expect(browserError.status).toBe(400);
    }
  });

  it('validates successful envelopes and keeps authentication semantics intact', () => {
    const schema = { safeParse: () => ({ success: true as const, data: { ready: true } }) };
    expect(unwrapLocalizedBackendEnvelope({ code: 2000, result: { ready: true } }, schema)).toEqual(
      { ready: true },
    );
    expect(() => unwrapLocalizedBackendEnvelope({ invalid: true }, schema)).toThrow(ApiError);
    expect(resolveErrorMessage(new ApiError({ code: 'SESSION_EXPIRED', status: 401 })).key).toBe(
      'apiErrors.sessionExpired',
    );
  });
});
