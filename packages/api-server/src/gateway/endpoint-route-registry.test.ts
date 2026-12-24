import type { RequestMode } from '@repo/api-core';
import { describe, expect, it } from 'vitest';

import { EndpointRouteRegistry, type GatewayEndpointRegistration } from './endpoint-route-registry';

describe('EndpointRouteRegistry', () => {
  it('preserves explicit requestMode metadata and defaults to none', () => {
    const registry = new EndpointRouteRegistry([
      route('POST', '/documents', 'multipart'),
      route('PATCH', '/accounts/:accountId', 'json'),
      route('GET', '/accounts/:accountId'),
    ]);

    expect(registry.resolve('POST', '/documents')?.requestMode).toBe('multipart');
    expect(registry.resolve('PATCH', '/accounts/account-1')?.requestMode).toBe('json');
    expect(registry.resolve('GET', '/accounts/account-1')?.requestMode).toBe('none');
  });

  it('preserves and validates endpoint-specific timeout metadata', () => {
    const registry = new EndpointRouteRegistry([
      { ...route('POST', '/slow-operation'), timeoutMs: 120_000 },
    ]);

    expect(registry.resolve('POST', '/slow-operation')?.timeoutMs).toBe(120_000);
    expect(
      () =>
        new EndpointRouteRegistry([{ ...route('POST', '/slow-operation'), timeoutMs: 600_001 }]),
    ).toThrow(RangeError);
  });

  it('rejects a request body mode on GET routes', () => {
    expect(() => new EndpointRouteRegistry([route('GET', '/accounts', 'json')])).toThrow(
      'GET Gateway route는 request body를 허용할 수 없습니다.',
    );
  });

  it.each([
    ['/accounts/current', '/accounts/:accountId'],
    ['/accounts/:accountId', '/accounts/:slug'],
    ['/files/*', '/files/archive/report'],
    ['/files/*', '/files/:fileId'],
    ['/files/*', '/files/archive/*'],
  ])('rejects overlapping templates %s and %s', (left, right) => {
    expect(() => new EndpointRouteRegistry([route('GET', left), route('GET', right)])).toThrow(
      'Gateway route가 서로 겹칩니다:',
    );
  });

  it('reports the same conflicting pair regardless of registration order', () => {
    const left = route('GET', '/accounts/current');
    const right = route('GET', '/accounts/:accountId');

    expect(constructionErrorMessage([left, right])).toBe(constructionErrorMessage([right, left]));
  });

  it('allows disjoint literal, parameter, wildcard, and method routes', () => {
    const registry = new EndpointRouteRegistry([
      route('GET', '/accounts/current'),
      route('GET', '/accounts/archived'),
      route('GET', '/members/:memberId'),
      route('GET', '/files'),
      route('GET', '/files/*'),
      route('GET', '/images/*'),
      route('POST', '/accounts/:accountId', 'json'),
    ]);

    expect(registry.resolve('GET', '/accounts/current')?.route).toBe('/accounts/current');
    expect(registry.resolve('GET', '/files')?.route).toBe('/files');
    expect(registry.resolve('GET', '/files/a')?.route).toBe('/files/*');
    expect(registry.resolve('POST', '/accounts/current')?.route).toBe('/accounts/:accountId');
  });
});

function route(
  method: GatewayEndpointRegistration['method'],
  path: string,
  requestMode?: RequestMode,
): GatewayEndpointRegistration {
  return {
    method,
    route: path,
    auth: 'required',
    ...(requestMode === undefined ? {} : { requestMode }),
  };
}

function constructionErrorMessage(routes: readonly GatewayEndpointRegistration[]): string {
  try {
    new EndpointRouteRegistry(routes);
  } catch (error: unknown) {
    if (error instanceof Error) {
      return error.message;
    }
  }

  throw new Error('Gateway route construction이 실패하지 않았습니다.');
}
