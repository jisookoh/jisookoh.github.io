import { afterEach, describe, expect, it, vi } from 'vitest';

import { TokenCipher, deriveTokenCipherKey } from '../crypto/token-cipher';
import { InMemoryDistributedLock } from '../lock/distributed-lock';
import type { ApiServerObservationListener } from '../observability/api-server-observability';
import { SessionRefreshCoordinator } from '../refresh/session-refresh-coordinator';
import { InMemorySessionVault } from '../session/in-memory-session-vault';
import { EncryptedCookieSessionVault } from '../session/encrypted-cookie-session-vault';
import type { TokenSet } from '../session/session.types';
import { createApiGateway } from './api-gateway';
import { EndpointRouteRegistry } from './endpoint-route-registry';

const sessionId = 'g'.repeat(43);
const domainSchema = {
  safeParse(value: unknown) {
    return isRecord(value) && typeof value.id === 'string'
      ? { success: true as const, data: { id: value.id } }
      : { success: false as const, error: new TypeError('invalid domain') };
  },
};

afterEach(() => {
  vi.useRealTimers();
});

describe('createApiGateway', () => {
  it('uses a route-specific timeout instead of the gateway default', async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn<typeof fetch>(
      (_input, init) =>
        new Promise((resolve, reject) => {
          const timer = setTimeout(
            () => resolve(Response.json({ code: 2000, result: { id: 'slow-success' } })),
            20,
          );
          init?.signal?.addEventListener(
            'abort',
            () => {
              clearTimeout(timer);
              reject(init.signal?.reason);
            },
            { once: true },
          );
        }),
    );
    const gateway = createGateway({
      routes: new EndpointRouteRegistry([
        {
          method: 'POST',
          route: '/slow-operation',
          auth: 'none',
          responseMode: 'json',
          timeoutMs: 50,
          schema: domainSchema,
        },
      ]),
      fetch: fetchMock,
    });
    const request = gateway.handle({
      method: 'POST',
      path: '/slow-operation',
      headers: new Headers(),
    });

    await vi.advanceTimersByTimeAsync(20);

    const result = await request;
    expect(result.response.status).toBe(200);
    await expect(result.response.json()).resolves.toEqual({ id: 'slow-success' });
  });

  it('emits privacy-safe gateway observations and isolates listener failures', async () => {
    const observations: unknown[] = [];
    const gateway = createGateway({
      routes: new EndpointRouteRegistry([
        {
          method: 'GET',
          route: '/health',
          auth: 'none',
          responseMode: 'json',
          schema: domainSchema,
        },
      ]),
      fetch: async () => Response.json({ code: 2000, result: { id: 'healthy' } }),
      observe: (observation) => {
        observations.push(observation);
        throw new Error('observer failure');
      },
    });

    const result = await gateway.handle({
      method: 'GET',
      path: '/health',
      headers: new Headers(),
    });

    expect(result.response.status).toBe(200);
    expect(observations).toEqual([
      expect.objectContaining({
        name: 'gateway.upstream.completed',
        outcome: 'response',
        status: 200,
        replayed: false,
      }),
      expect.objectContaining({
        name: 'gateway.request.completed',
        outcome: 'success',
        status: 200,
      }),
    ]);
    for (const observation of observations) {
      expect(observation).not.toHaveProperty('sessionId');
      expect(observation).not.toHaveProperty('path');
      expect(observation).not.toHaveProperty('token');
      expect(observation).not.toHaveProperty('error');
    }
  });

  it('rejects unregistered routes without contacting upstream', async () => {
    const fetchMock = vi.fn<typeof fetch>();
    const gateway = createGateway({ routes: new EndpointRouteRegistry(), fetch: fetchMock });

    const result = await gateway.handle({
      method: 'GET',
      path: '/not-registered',
      headers: new Headers(),
    });

    expect(result.response.status).toBe(404);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('injects only the server token, filters headers, and returns domain JSON', async () => {
    const vault = createVault();
    await vault.create('member-1', {
      accessToken: 'server-access',
      refreshToken: 'server-refresh',
    });
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      const headers = new Headers(init?.headers);
      expect(headers.get('authorization')).toBe('Bearer server-access');
      expect(headers.get('cookie')).toBeNull();
      expect(headers.get('refreshtoken')).toBeNull();
      expect(headers.get('x-not-allowed')).toBeNull();
      expect(headers.get('x-request-id')).toBe('trace-one');
      return Response.json(
        { code: 2000, result: { id: 'account-1' } },
        { headers: { 'x-trace-id': 'trace-upstream' } },
      );
    });
    const gateway = createGateway({ routes: createRoutes(), fetch: fetchMock, vault });
    const headers = new Headers({
      authorization: 'Bearer browser-attack',
      cookie: 'stolen=true',
      refreshtoken: 'browser-refresh',
      'x-not-allowed': 'secret',
      'x-request-id': 'trace-one',
    });

    const result = await gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1?cursor=next',
      headers,
    });

    expect(result.sessionExpired).toBe(false);
    expect(await result.response.json()).toEqual({ id: 'account-1' });
    expect(result.response.headers.get('x-trace-id')).toBe('trace-upstream');
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('rejects a body that violates the registered requestMode before upstream', async () => {
    const fetchMock = vi.fn<typeof fetch>();
    const gateway = createGateway({
      routes: new EndpointRouteRegistry([
        {
          method: 'POST',
          route: '/actions/run',
          auth: 'none',
          requestMode: 'none',
        },
      ]),
      fetch: fetchMock,
    });

    const result = await gateway.handle({
      method: 'POST',
      path: '/actions/run',
      headers: new Headers({ 'content-type': 'application/json' }),
      body: new TextEncoder().encode('{}'),
    });

    expect(result.response.status).toBe(400);
    expect(await result.response.json()).toMatchObject({
      error: { code: 'UNEXPECTED_REQUEST_BODY' },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('isolates auth:none routes from the session vault and terminal auth classification', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'access-1', refreshToken: 'refresh-1' });
    const read = vi.spyOn(vault, 'read').mockRejectedValue(new Error('vault unavailable'));
    const fetchMock = vi.fn<typeof fetch>(async () =>
      Response.json({ code: 4018, message: 'public business failure' }, { status: 401 }),
    );
    const gateway = createGateway({
      routes: new EndpointRouteRegistry([
        { method: 'GET', route: '/public/status', auth: 'none', responseMode: 'json' },
      ]),
      fetch: fetchMock,
      vault,
      classifyUpstreamResponse: () => 'expire',
    });

    const result = await gateway.handle({
      sessionId,
      method: 'GET',
      path: '/public/status',
      headers: new Headers(),
    });

    expect(read).not.toHaveBeenCalled();
    expect(result.sessionExpired).toBe(false);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('does not report anonymous optional endpoint failures as an expired browser session', async () => {
    const vault = createVault();
    const gateway = createGateway({
      routes: new EndpointRouteRegistry([
        { method: 'GET', route: '/optional/status', auth: 'optional', responseMode: 'json' },
      ]),
      fetch: async () => Response.json({ code: 4018 }, { status: 401 }),
      vault,
      classifyUpstreamResponse: () => 'expire',
    });

    const result = await gateway.handle({
      method: 'GET',
      path: '/optional/status',
      headers: new Headers(),
    });

    expect(result.sessionExpired).toBe(false);
  });

  it('refreshes once for 20 concurrent expired requests and retries each request once', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'expired-access', refreshToken: 'refresh-1' });
    let refreshCount = 0;
    const refreshCoordinator = new SessionRefreshCoordinator({
      vault,
      lock: new InMemoryDistributedLock(),
      refresher: {
        refresh: async () => {
          refreshCount += 1;
          await wait(10);
          return { accessToken: 'fresh-access', refreshToken: 'refresh-2' };
        },
      },
      pollIntervalMs: 1,
      refreshTimeoutMs: 500,
      lockTtlMs: 1_000,
    });
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      const token = new Headers(init?.headers).get('authorization');
      return token === 'Bearer expired-access'
        ? Response.json({ code: 4013, httpStatusCode: 401 }, { status: 401 })
        : Response.json({ code: 2000, result: { id: 'account-1' } });
    });
    const gateway = createGateway({
      routes: createRoutes(),
      fetch: fetchMock,
      vault,
      refreshCoordinator,
    });

    const results = await Promise.all(
      Array.from({ length: 20 }, () =>
        gateway.handle({
          sessionId,
          method: 'GET',
          path: '/accounts/account-1',
          headers: new Headers(),
        }),
      ),
    );

    expect(refreshCount).toBe(1);
    expect(results.every((result) => result.response.status === 200)).toBe(true);
    expect(results.every((result) => result.sessionExpired === false)).toBe(true);
    expect(await vault.read(sessionId)).toMatchObject({ version: 2 });
  });

  it('stateless session refresh가 새 암호화 cookie 값을 gateway 결과에 포함한다', async () => {
    const vault = new EncryptedCookieSessionVault({
      cipher: new TokenCipher({
        currentKeyVersion: 'v1',
        keys: {
          v1: deriveTokenCipherKey('gateway-test-session-secret-that-is-long-enough'),
        },
      }),
      namespace: 'wallet:test',
      sessionTtlMs: 60_000,
      now: () => 1_000,
    });
    const created = await vault.create('member-1', {
      accessToken: 'expired-access',
      refreshToken: 'refresh-1',
      accessTokenExpiresAt: 1_001,
    });
    const refreshCoordinator = new SessionRefreshCoordinator({
      vault,
      lock: new InMemoryDistributedLock(),
      refresher: {
        refresh: async () => ({
          accessToken: 'fresh-access',
          refreshToken: 'refresh-2',
          accessTokenExpiresAt: 100_000,
        }),
      },
      refreshTimeoutMs: 500,
      lockTtlMs: 1_000,
    });
    const gateway = createApiGateway({
      upstreamBaseUrl: 'https://api.example.test',
      routes: createRoutes(),
      vault,
      refreshCoordinator,
      now: () => 1_000,
      fetch: async (_input, init) => {
        expect(new Headers(init?.headers).get('authorization')).toBe('Bearer fresh-access');
        return Response.json({ code: 2000, result: { id: 'account-1' } });
      },
    });

    const result = await gateway.handle({
      sessionId: created.sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });

    expect(result.response.status).toBe(200);
    expect(result.sessionId).toBeDefined();
    expect(result.sessionId).not.toBe(created.sessionId);
    await expect(vault.read(result.sessionId ?? '')).resolves.toMatchObject({ version: 2 });
  });

  it('holds later requests before upstream while another instance refreshes the session', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'expired-access', refreshToken: 'refresh-1' });
    const lock = new InMemoryDistributedLock();
    let markRefreshStarted: (() => void) | undefined;
    let resolveRefresh: ((tokens: TokenSet) => void) | undefined;
    const refreshStarted = new Promise<void>((resolve) => {
      markRefreshStarted = resolve;
    });
    const refreshResult = new Promise<TokenSet>((resolve) => {
      resolveRefresh = resolve;
    });
    const refresh = vi.fn(async () => {
      markRefreshStarted?.();
      return refreshResult;
    });
    const firstCoordinator = new SessionRefreshCoordinator({
      vault,
      lock,
      refresher: { refresh },
      pollIntervalMs: 1,
      refreshTimeoutMs: 500,
      lockTtlMs: 1_000,
    });
    const secondCoordinator = new SessionRefreshCoordinator({
      vault,
      lock,
      refresher: { refresh },
      pollIntervalMs: 1,
      refreshTimeoutMs: 500,
      lockTtlMs: 1_000,
    });
    const tokensSeen: string[] = [];
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      const token = new Headers(init?.headers).get('authorization') ?? '';
      tokensSeen.push(token);
      return token === 'Bearer expired-access'
        ? Response.json({ code: 4013, httpStatusCode: 401 }, { status: 401 })
        : Response.json({ code: 2000, result: { id: 'account-1' } });
    });
    const firstGateway = createGateway({
      routes: createRoutes(),
      fetch: fetchMock,
      vault,
      refreshCoordinator: firstCoordinator,
    });
    const secondGateway = createGateway({
      routes: createRoutes(),
      fetch: fetchMock,
      vault,
      refreshCoordinator: secondCoordinator,
    });

    const firstRequest = firstGateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });
    await refreshStarted;
    const laterRequest = secondGateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });
    await wait(5);

    expect(tokensSeen).toEqual(['Bearer expired-access']);
    resolveRefresh?.({ accessToken: 'fresh-access', refreshToken: 'refresh-2' });
    const results = await Promise.all([firstRequest, laterRequest]);

    expect(results.every((result) => result.response.status === 200)).toBe(true);
    expect(refresh).toHaveBeenCalledOnce();
    expect(tokensSeen.filter((token) => token === 'Bearer expired-access')).toHaveLength(1);
    expect(tokensSeen.filter((token) => token === 'Bearer fresh-access')).toHaveLength(2);
  });

  it('rechecks a newer session version when that version is also being refreshed', async () => {
    const vault = createVault();
    const initial = await vault.create('member-1', {
      accessToken: 'access-v1',
      refreshToken: 'refresh-v1',
    });
    const versionTwo = {
      ...initial,
      version: 2,
      tokens: { accessToken: 'access-v2', refreshToken: 'refresh-v2' },
    };
    const versionThree = {
      ...initial,
      version: 3,
      tokens: { accessToken: 'access-v3', refreshToken: 'refresh-v3' },
    };
    let completeSecondRefresh: ((session: typeof versionThree) => void) | undefined;
    const secondRefresh = new Promise<typeof versionThree>((resolve) => {
      completeSecondRefresh = resolve;
    });
    const waitForInFlight = vi.fn(async (_sessionId: string, version: number) => {
      if (version === 1) {
        return versionTwo;
      }
      if (version === 2) {
        return secondRefresh;
      }
      return null;
    });
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      expect(new Headers(init?.headers).get('authorization')).toBe('Bearer access-v3');
      return Response.json({ code: 2000, result: { id: 'account-1' } });
    });
    const gateway = createGateway({
      routes: createRoutes(),
      fetch: fetchMock,
      vault,
      refreshCoordinator: {
        waitForInFlight,
        refresh: async () => versionThree,
      },
    });

    const request = gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });
    await wait(5);
    expect(fetchMock).not.toHaveBeenCalled();

    completeSecondRefresh?.(versionThree);
    const result = await request;

    expect(result.response.status).toBe(200);
    expect(waitForInFlight).toHaveBeenCalledTimes(3);
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('refreshes an expiring token before the first upstream request', async () => {
    const vault = createVault();
    await vault.create('member-1', {
      accessToken: 'expiring-access',
      refreshToken: 'refresh-1',
      accessTokenExpiresAt: 10_000,
    });
    const refresh = vi.fn(async () => ({
      accessToken: 'fresh-access',
      refreshToken: 'refresh-2',
      accessTokenExpiresAt: 100_000,
    }));
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      expect(new Headers(init?.headers).get('authorization')).toBe('Bearer fresh-access');
      return Response.json({ code: 2000, result: { id: 'account-1' } });
    });
    const gateway = createApiGateway({
      upstreamBaseUrl: 'https://api.example.test',
      routes: createRoutes(),
      vault,
      refreshCoordinator: new SessionRefreshCoordinator({
        vault,
        lock: new InMemoryDistributedLock(),
        refresher: { refresh },
        refreshTimeoutMs: 500,
        lockTtlMs: 1_000,
      }),
      fetch: fetchMock,
      now: () => 5_000,
      refreshSkewMs: 5_000,
    });

    const result = await gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });

    expect(result.response.status).toBe(200);
    expect(refresh).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('cancels only a waiting request while the shared refresh continues', async () => {
    const vault = createVault();
    await vault.create('member-1', {
      accessToken: 'expiring-access',
      refreshToken: 'refresh-1',
      accessTokenExpiresAt: 10_000,
    });
    let resolveRefresh: ((tokens: TokenSet) => void) | undefined;
    const refreshResult = new Promise<TokenSet>((resolve) => {
      resolveRefresh = resolve;
    });
    const refresh = vi.fn(() => refreshResult);
    const coordinator = new SessionRefreshCoordinator({
      vault,
      lock: new InMemoryDistributedLock(),
      refresher: { refresh },
      refreshTimeoutMs: 500,
      lockTtlMs: 1_000,
    });
    const fetchMock = vi.fn<typeof fetch>(async () =>
      Response.json({ code: 2000, result: { id: 'account-1' } }),
    );
    const gateway = createApiGateway({
      upstreamBaseUrl: 'https://api.example.test',
      routes: createRoutes(),
      vault,
      refreshCoordinator: coordinator,
      fetch: fetchMock,
      now: () => 5_000,
      refreshSkewMs: 5_000,
    });
    const firstRequest = gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });
    await wait(1);
    const abortController = new AbortController();
    const waitingRequest = gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
      signal: abortController.signal,
    });
    abortController.abort();

    const aborted = await waitingRequest;
    expect(aborted.response.status).toBe(408);
    expect((await aborted.response.json()).error.code).toBe('REQUEST_ABORTED');
    expect(refresh).toHaveBeenCalledOnce();

    resolveRefresh?.({
      accessToken: 'fresh-access',
      refreshToken: 'refresh-2',
      accessTokenExpiresAt: 100_000,
    });
    await expect(firstRequest).resolves.toMatchObject({ sessionExpired: false });
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it('normalizes an HTTP 200 business error instead of leaking its envelope', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'access-1', refreshToken: 'refresh-1' });
    const gateway = createGateway({
      routes: createRoutes(),
      vault,
      fetch: async () =>
        Response.json(
          { code: 4001, message: 'raw upstream detail' },
          { headers: { 'x-trace-id': 'trace-error' } },
        ),
    });

    const result = await gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });

    expect(result.response.status).toBe(400);
    const body = await result.response.text();
    expect(body).not.toContain('raw upstream detail');
    expect(body).toContain('4001');
    expect(result.response.headers.get('x-trace-id')).toBe('trace-error');
  });

  it('does not mask a JSON business error as a successful no-content response', async () => {
    const vault = createVault();
    const gateway = createApiGateway({
      upstreamBaseUrl: 'https://api.example.test',
      routes: new EndpointRouteRegistry([
        {
          method: 'POST',
          route: '/actions/finish',
          auth: 'none',
          requestMode: 'none',
          responseMode: 'no-content',
        },
      ]),
      vault,
      refreshCoordinator: {
        waitForInFlight: async () => null,
        refresh: async () => {
          throw new Error('unexpected refresh');
        },
      },
      fetch: async () => Response.json({ code: 4001, message: 'business failure' }),
      normalizeUpstreamResponse: () => {
        throw new (class extends Error {})();
      },
    });

    const result = await gateway.handle({
      method: 'POST',
      path: '/actions/finish',
      headers: new Headers(),
    });

    expect(result.response.status).toBe(502);
    expect(await result.response.json()).toMatchObject({ error: { code: 'INVALID_RESPONSE' } });
  });

  it('accepts an empty 204 for a JSON-or-no-content route when its schema allows undefined', async () => {
    const vault = createVault();
    const optionalDomainSchema = {
      safeParse(value: unknown) {
        return value === undefined
          ? { success: true as const, data: undefined }
          : { success: false as const, error: new TypeError('expected undefined') };
      },
    };
    const gateway = createApiGateway({
      upstreamBaseUrl: 'https://api.example.test',
      routes: new EndpointRouteRegistry([
        {
          method: 'PATCH',
          route: '/settings',
          auth: 'none',
          requestMode: 'json',
          responseMode: 'json-or-no-content',
          schema: optionalDomainSchema,
        },
      ]),
      vault,
      refreshCoordinator: {
        waitForInFlight: async () => null,
        refresh: async () => {
          throw new Error('unexpected refresh');
        },
      },
      fetch: async () => new Response(null, { status: 204 }),
    });

    const result = await gateway.handle({
      method: 'PATCH',
      path: '/settings',
      headers: new Headers({ 'content-type': 'application/json' }),
      body: new TextEncoder().encode('{}'),
    });

    expect(result.response.status).toBe(204);
    expect(await result.response.text()).toBe('');
  });

  it('runs the configured JSON normalizer for successful HTTP responses', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'access-1', refreshToken: 'refresh-1' });
    const normalizeUpstreamResponse = vi.fn(() => ({ id: 'normalized-account' }));
    const gateway = createApiGateway({
      upstreamBaseUrl: 'https://api.example.test',
      routes: createRoutes(),
      vault,
      refreshCoordinator: new SessionRefreshCoordinator({
        vault,
        lock: new InMemoryDistributedLock(),
        refresher: {
          refresh: async () => ({ accessToken: 'access-2', refreshToken: 'refresh-2' }),
        },
        refreshTimeoutMs: 500,
        lockTtlMs: 1_000,
      }),
      fetch: async () => Response.json({ code: 2000, result: { id: 'raw-account' } }),
      normalizeUpstreamResponse,
    });

    const result = await gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });

    expect(normalizeUpstreamResponse).toHaveBeenCalledOnce();
    expect(await result.response.json()).toEqual({ id: 'normalized-account' });
  });

  it('does not guess that an unclassified 401 means token expiry', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'access-1', refreshToken: 'refresh-1' });
    const refresh = vi.fn(async () => ({ accessToken: 'access-2', refreshToken: 'refresh-2' }));
    const gateway = createApiGateway({
      upstreamBaseUrl: 'https://api.example.test',
      routes: createRoutes(),
      vault,
      refreshCoordinator: new SessionRefreshCoordinator({
        vault,
        lock: new InMemoryDistributedLock(),
        refresher: { refresh },
        refreshTimeoutMs: 500,
        lockTtlMs: 1_000,
      }),
      fetch: async () => Response.json({ code: 4011, httpStatusCode: 401 }, { status: 401 }),
    });

    const result = await gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });

    expect(refresh).not.toHaveBeenCalled();
    expect(result.sessionExpired).toBe(false);
    expect(result.response.status).toBe(401);
    expect(await vault.read(sessionId)).toMatchObject({ version: 1 });
  });

  it('expires the session after the one allowed retry also requires refresh', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'expired-access', refreshToken: 'refresh-1' });
    const fetchMock = vi.fn<typeof fetch>(async () =>
      Response.json({ code: 4013, httpStatusCode: 401 }, { status: 401 }),
    );
    const gateway = createGateway({ routes: createRoutes(), fetch: fetchMock, vault });

    const result = await gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(result.sessionExpired).toBe(true);
    expect(result.response.status).toBe(401);
    expect(await vault.read(sessionId)).toBeNull();
  });

  it('does not expire a newer session because of a stale terminal response', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'stale-access', refreshToken: 'refresh-1' });
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      const token = new Headers(init?.headers).get('authorization');
      if (token === 'Bearer stale-access') {
        await vault.replaceTokens(sessionId, 1, {
          accessToken: 'fresh-access',
          refreshToken: 'refresh-2',
        });
        return Response.json({ code: 4018, httpStatusCode: 401 }, { status: 401 });
      }
      return Response.json({ code: 2000, result: { id: 'account-1' } });
    });
    const gateway = createGateway({
      routes: createRoutes(),
      fetch: fetchMock,
      vault,
      classifyUpstreamResponse: (context) => {
        const body = new TextDecoder().decode(context.body);
        return body.includes('4018') ? 'expire' : 'pass';
      },
    });

    const result = await gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });

    expect(result.sessionExpired).toBe(false);
    expect(result.response.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(await vault.read(sessionId)).toMatchObject({ version: 2 });
  });

  it('refreshes but does not replay a mutation unless the endpoint opts in', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'expired-access', refreshToken: 'refresh-1' });
    const fetchMock = vi.fn<typeof fetch>(async () =>
      Response.json({ code: 4013, httpStatusCode: 401 }, { status: 401 }),
    );
    const gateway = createGateway({
      routes: new EndpointRouteRegistry([
        {
          method: 'POST',
          route: '/accounts',
          auth: 'required',
          requestMode: 'json',
          responseMode: 'json',
          schema: domainSchema,
        },
      ]),
      fetch: fetchMock,
      vault,
    });

    const result = await gateway.handle({
      sessionId,
      method: 'POST',
      path: '/accounts',
      headers: new Headers({ 'content-type': 'application/json' }),
      body: new TextEncoder().encode('{"name":"main"}'),
    });

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(result.response.status).toBe(409);
    expect(result.sessionExpired).toBe(false);
    expect(await vault.read(sessionId)).toMatchObject({ version: 2 });
  });

  it('can classify terminal upstream responses without attempting refresh', async () => {
    const vault = createVault();
    await vault.create('member-1', { accessToken: 'access-1', refreshToken: 'refresh-1' });
    const refresh = vi.fn(async (tokens: TokenSet) => tokens);
    const gateway = createGateway({
      routes: createRoutes(),
      vault,
      fetch: async () => Response.json({ code: 4018 }, { status: 401 }),
      classifyUpstreamResponse: (context) =>
        new TextDecoder().decode(context.body).includes('4018') ? 'expire' : 'pass',
      refreshCoordinator: {
        waitForInFlight: async () => null,
        refresh: async () => {
          const current = await vault.read(sessionId);
          if (current === null) {
            throw new Error('missing');
          }
          await refresh(current.tokens);
          return current;
        },
      },
    });

    const result = await gateway.handle({
      sessionId,
      method: 'GET',
      path: '/accounts/account-1',
      headers: new Headers(),
    });

    expect(result.sessionExpired).toBe(true);
    expect(refresh).not.toHaveBeenCalled();
    expect(await vault.read(sessionId)).toBeNull();
  });
});

interface CreateGatewayTestOptions {
  readonly routes: EndpointRouteRegistry;
  readonly fetch?: typeof fetch;
  readonly vault?: InMemorySessionVault;
  readonly refreshCoordinator?: {
    refresh(
      sessionIdValue: string,
      version: number,
    ): ReturnType<SessionRefreshCoordinator['refresh']>;
    waitForInFlight(
      sessionIdValue: string,
      version: number,
    ): ReturnType<SessionRefreshCoordinator['waitForInFlight']>;
  };
  readonly classifyUpstreamResponse?: (context: {
    readonly status: number;
    readonly body: Uint8Array;
  }) => 'pass' | 'refresh' | 'expire';
  readonly observe?: ApiServerObservationListener;
}

function createGateway(options: CreateGatewayTestOptions) {
  const vault = options.vault ?? createVault();
  return createApiGateway({
    upstreamBaseUrl: 'https://api.example.test',
    routes: options.routes,
    vault,
    refreshCoordinator:
      options.refreshCoordinator ??
      new SessionRefreshCoordinator({
        vault,
        lock: new InMemoryDistributedLock(),
        refresher: {
          refresh: async () => ({ accessToken: 'fresh-access', refreshToken: 'fresh-refresh' }),
        },
        refreshTimeoutMs: 500,
        lockTtlMs: 1_000,
      }),
    ...(options.fetch === undefined ? {} : { fetch: options.fetch }),
    ...(options.observe === undefined ? {} : { observe: options.observe }),
    ...(options.classifyUpstreamResponse === undefined
      ? { classifyUpstreamResponse: (context) => (context.status === 401 ? 'refresh' : 'pass') }
      : { classifyUpstreamResponse: options.classifyUpstreamResponse }),
  });
}

function createVault(): InMemorySessionVault {
  return new InMemorySessionVault({ createSessionId: () => sessionId });
}

function createRoutes(): EndpointRouteRegistry {
  return new EndpointRouteRegistry([
    {
      method: 'GET',
      route: '/accounts/:accountId',
      auth: 'required',
      responseMode: 'json',
      schema: domainSchema,
    },
  ]);
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
