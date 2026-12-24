import { describe, expect, it } from 'vitest';

import { ApiError } from '../error';
import { defineEndpoint } from './endpoint';

const stringSchema = {
  safeParse(value: unknown) {
    return typeof value === 'string'
      ? ({ success: true, data: value } as const)
      : ({ success: false, error: new TypeError('not a string') } as const);
  },
};

describe('defineEndpoint', () => {
  it('defaults refresh replay to GET only', () => {
    const getEndpoint = defineEndpoint({
      method: 'GET',
      route: '/items',
      path: () => '/items',
      schema: stringSchema,
    });
    const postEndpoint = defineEndpoint({
      method: 'POST',
      route: '/items',
      path: () => '/items',
      requestMode: 'json',
      schema: stringSchema,
    });

    expect(getEndpoint.retryAfterRefresh).toBe(true);
    expect(postEndpoint.retryAfterRefresh).toBe(false);
  });
  it('applies secure defaults and parses output at runtime', () => {
    const endpoint = defineEndpoint<void, string>({
      method: 'GET',
      route: '/accounts',
      path: () => '/accounts',
      schema: stringSchema,
    });

    expect(endpoint.auth).toBe('required');
    expect(endpoint.requestMode).toBe('none');
    expect(endpoint.responseMode).toBe('json');
    expect(endpoint.path()).toBe('/accounts');
    expect(endpoint.parse('ok')).toBe('ok');
    expect(Object.isFrozen(endpoint)).toBe(true);
  });

  it('accepts a JSON-or-no-content response contract', () => {
    const endpoint = defineEndpoint<void, string>({
      method: 'PATCH',
      route: '/settings',
      path: () => '/settings',
      responseMode: 'json-or-no-content',
      schema: stringSchema,
    });

    expect(endpoint.responseMode).toBe('json-or-no-content');
  });

  it('preserves a bounded endpoint-specific timeout', () => {
    const endpoint = defineEndpoint<void, string>({
      method: 'POST',
      route: '/slow-operation',
      path: () => '/slow-operation',
      timeoutMs: 120_000,
      schema: stringSchema,
    });

    expect(endpoint.timeoutMs).toBe(120_000);
    expect(() =>
      defineEndpoint<void, string>({
        method: 'POST',
        route: '/slow-operation',
        path: () => '/slow-operation',
        timeoutMs: 600_001,
        schema: stringSchema,
      }),
    ).toThrow(RangeError);
  });

  it('rejects an unsafe generated path at call time', () => {
    const endpoint = defineEndpoint<string, string>({
      method: 'GET',
      route: '/accounts/:accountId',
      path: (path) => path,
      schema: stringSchema,
    });

    expect(() => endpoint.path('https://evil.example/accounts')).toThrow(TypeError);
    expect(() => endpoint.path('/%252e%252e/secrets')).toThrow(TypeError);
  });

  it('normalizes schema failures without leaking validation internals', () => {
    const endpoint = defineEndpoint<void, string>({
      method: 'GET',
      route: '/accounts',
      path: () => '/accounts',
      schema: stringSchema,
    });

    expect(() => endpoint.parse(123)).toThrowError(
      expect.objectContaining<Partial<ApiError>>({
        code: 'INVALID_RESPONSE',
        status: 502,
        message: '서버 응답 형식이 올바르지 않습니다.',
      }),
    );
  });

  it('does not allow GET request bodies', () => {
    expect(() =>
      defineEndpoint<void, string>({
        method: 'GET',
        route: '/accounts',
        path: () => '/accounts',
        requestMode: 'json',
        schema: stringSchema,
      }),
    ).toThrow(TypeError);
  });

  it('requires a safe server allowlist route', () => {
    expect(() =>
      defineEndpoint<void, string>({
        method: 'GET',
        route: '/accounts/*/private',
        path: () => '/accounts/123/private',
        schema: stringSchema,
      }),
    ).toThrow(TypeError);
  });
});
