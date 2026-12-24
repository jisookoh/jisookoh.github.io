import { describe, expect, it } from 'vitest';

import {
  isSafeApiPath,
  isSafeReturnTo,
  isSafeRouteTemplate,
  matchesRouteTemplate,
} from './safe-path';

describe('safe paths', () => {
  it('accepts an origin-relative API path and encoded query data', () => {
    expect(isSafeApiPath('/accounts?cursor=a%2Fb')).toBe(true);
    expect(isSafeApiPath('/')).toBe(true);
  });

  it.each([
    'https://evil.example/accounts',
    '//evil.example/accounts',
    '/%2e%2e/secrets',
    '/%252e%252e/secrets',
    '/accounts/a%2Fb',
    '/accounts/a%252Fb',
    '/accounts\\..\\secrets',
    '/accounts//secrets',
    '/accounts#fragment',
    '/accounts\nnext',
    ' /accounts',
  ])('rejects unsafe API path %s', (path) => {
    expect(isSafeApiPath(path)).toBe(false);
  });

  it('allows only same-origin return destinations', () => {
    expect(isSafeReturnTo('/accounts?page=2#history')).toBe(true);
    expect(isSafeReturnTo('//evil.example')).toBe(false);
    expect(isSafeReturnTo('/%2f%2fevil.example')).toBe(false);
    expect(isSafeReturnTo('javascript:alert(1)')).toBe(false);
  });
});

describe('route templates', () => {
  it('matches literal, parameter, and final wildcard segments', () => {
    expect(isSafeRouteTemplate('/accounts/:accountId/history')).toBe(true);
    expect(
      matchesRouteTemplate('/accounts/:accountId/history', '/accounts/123/history?size=10'),
    ).toBe(true);
    expect(matchesRouteTemplate('/files/*', '/files/2026/report.pdf')).toBe(true);
    expect(matchesRouteTemplate('/accounts/:accountId', '/accounts/123/history')).toBe(false);
  });

  it('rejects malformed or traversal templates', () => {
    expect(isSafeRouteTemplate('/accounts/*/history')).toBe(false);
    expect(isSafeRouteTemplate('/accounts/:')).toBe(false);
    expect(isSafeRouteTemplate('/accounts/../secrets')).toBe(false);
  });
});
