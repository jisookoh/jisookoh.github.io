import { NextRequest } from 'next/server';
import { describe, expect, it, vi } from 'vitest';

import {
  assertGatewaySegments,
  createGatewayHandlers,
  createLoginHandler,
  createLogoutHandler,
  createSessionHandler,
} from './handlers';
import { createDevelopmentLayeredRateLimitGuard, type RateLimitDecision } from './rate-limit';
import {
  createHmacRateLimitIdentityResolver,
  createRateLimitIdentitySignaturePayload,
} from './rate-limit-identity';

const testCookie = {
  name: 'wallet-test-session',
  maxAgeSeconds: 3_600,
  secure: false,
} as const;

const allowAllRateLimit = {
  check: async () => ({ allowed: true }) as const,
};
const testRateLimitIdentity = {
  resolve: async () => 'verified-client',
};

describe('assertGatewaySegments', () => {
  it('정상 catch-all path segment를 허용한다', () => {
    expect(assertGatewaySegments(['accounts', 'member-1'])).toEqual(['accounts', 'member-1']);
  });

  it('path traversal과 encoded slash를 거부한다', () => {
    expect(() => assertGatewaySegments(['..'])).toThrow('올바르지');
    expect(() => assertGatewaySegments(['%2e%2e'])).toThrow('올바르지');
    expect(() => assertGatewaySegments(['accounts%2Fadmin'])).toThrow('올바르지');
    expect(() => assertGatewaySegments(['accounts%252Fadmin'])).toThrow('올바르지');
    expect(() => assertGatewaySegments(['%252e%252e'])).toThrow('올바르지');
    expect(() => assertGatewaySegments(['accounts\\admin'])).toThrow('올바르지');
  });
});

describe('handler rate limit', () => {
  it('HMAC resolver→login handler→layered guard를 실제 계약으로 연결한다', async () => {
    const secret = 'integration-secret-with-at-least-32-bytes';
    const audience = 'wallet:test';
    const timestamp = 1_700_000_000_000;
    const url = 'https://admin.example.com/api/auth/login';
    const identity = 'verified-edge-client';
    const signature = await signRateLimitIdentity({
      audience,
      identity,
      method: 'POST',
      secret,
      timestamp,
      url,
    });
    const handler = createLoginHandler({
      cookie: testCookie,
      rateLimitIdentity: createHmacRateLimitIdentityResolver({
        audience,
        secret,
        now: () => timestamp,
      }),
      rateLimit: createDevelopmentLayeredRateLimitGuard({
        clientLimit: 1,
        aggregateLimit: 2,
        windowMs: 60_000,
        maxClientEntries: 10,
        clientKey: (context) => context.clientIdentity,
        now: () => timestamp,
      }),
      login: async () => ({ sessionId: 'session-1', body: { name: 'admin' } }),
    });
    const createRequest = () =>
      new NextRequest(url, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          origin: 'https://admin.example.com',
          'x-wallet-client-id': identity,
          'x-wallet-client-signature': signature,
          'x-wallet-client-timestamp': String(timestamp),
        },
        body: '{}',
      });

    await expect(handler(createRequest())).resolves.toMatchObject({ status: 200 });
    await expect(handler(createRequest())).resolves.toMatchObject({ status: 429 });
  });

  it('검증된 client identity와 정규화된 user-agent만 login port에 전달한다', async () => {
    const login = vi.fn(async () => ({ sessionId: 'session-1', body: { name: 'admin' } }));
    const handler = createLoginHandler({
      cookie: testCookie,
      rateLimitIdentity: testRateLimitIdentity,
      rateLimit: allowAllRateLimit,
      login,
    });

    await handler(
      new NextRequest('https://admin.example.com/api/auth/login', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          origin: 'https://admin.example.com',
          'user-agent': ' Wallet   Browser/1.0 ',
        },
        body: '{}',
      }),
    );

    expect(login).toHaveBeenCalledWith(expect.anything(), expect.any(Uint8Array), {
      clientIdentity: 'verified-client',
      userAgent: 'Wallet Browser/1.0',
    });
  });

  it('검증된 client identity가 없으면 login body와 guard를 처리하기 전에 fail-closed한다', async () => {
    const check = vi.fn(async () => ({ allowed: true }) as const);
    const login = vi.fn(async () => ({ sessionId: 'new-session', body: { name: 'admin' } }));
    const handler = createLoginHandler({
      cookie: testCookie,
      rateLimit: { check },
      rateLimitIdentity: {
        resolve: async () => {
          throw new Error('unverified edge identity');
        },
      },
      login,
    });

    const response = await handler(
      new NextRequest('https://admin.example.com/api/auth/login', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          origin: 'https://admin.example.com',
        },
        body: '{"password":"must-not-be-processed"}',
      }),
    );

    expect(response.status).toBe(500);
    expect(check).not.toHaveBeenCalled();
    expect(login).not.toHaveBeenCalled();
  });

  it('login을 호출하기 전에 429로 차단하고 Retry-After를 전달한다', async () => {
    const decision: RateLimitDecision = { allowed: false, retryAfterMs: 1_500 };
    const check = vi.fn(async () => decision);
    const login = vi.fn(async () => ({ sessionId: 'new-session', body: { name: 'admin' } }));
    const handler = createLoginHandler({
      cookie: testCookie,
      rateLimit: { check },
      rateLimitIdentity: testRateLimitIdentity,
      login,
    });
    const request = new NextRequest('https://admin.example.com/api/auth/login', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        cookie: 'wallet-test-session=old-session',
        origin: 'https://admin.example.com',
      },
      body: '{}',
    });

    const response = await handler(request);

    expect(response.status).toBe(429);
    expect(response.headers.get('retry-after')).toBe('2');
    await expect(response.json()).resolves.toEqual({
      error: {
        code: 'RATE_LIMITED',
        message: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.',
        status: 429,
        retryable: true,
        retryAfterMs: 1_500,
      },
    });
    expect(login).not.toHaveBeenCalled();
    expect(check).toHaveBeenCalledWith(
      expect.objectContaining({
        scope: 'login',
        method: 'POST',
        resource: '/api/auth/login',
        sessionId: 'old-session',
        clientIdentity: 'verified-client',
      }),
    );
  });

  it('request body나 gateway를 처리하기 전에 gateway 요청을 차단한다', async () => {
    const decision: RateLimitDecision = { allowed: false, retryAfterMs: 10_000 };
    const check = vi.fn(async () => decision);
    const handle = vi.fn(async () => ({
      response: new Response(null, { status: 204 }),
      sessionExpired: false,
    }));
    const handlers = createGatewayHandlers({
      cookie: testCookie,
      rateLimit: { check },
      rateLimitIdentity: testRateLimitIdentity,
      gateway: { handle },
    });
    const request = new NextRequest(
      'https://admin.example.com/api/gateway/accounts/member-1?cursor=secret',
      {
        method: 'GET',
        headers: { cookie: 'wallet-test-session=session-1' },
      },
    );

    const response = await handlers.GET(request, {
      params: { path: ['accounts', 'member-1'] },
    });

    expect(response.status).toBe(429);
    expect(response.headers.get('retry-after')).toBe('10');
    expect(handle).not.toHaveBeenCalled();
    expect(check).toHaveBeenCalledWith(
      expect.objectContaining({
        scope: 'gateway',
        method: 'GET',
        resource: '/api/gateway/accounts/member-1',
        sessionId: 'session-1',
        clientIdentity: 'verified-client',
      }),
    );
  });

  it('session 제한을 vault read 전에 적용한다', async () => {
    const readSession = vi.fn(async () => ({
      authenticated: true,
      body: { authenticated: true },
    }));
    const handler = createSessionHandler({
      cookie: testCookie,
      rateLimitIdentity: testRateLimitIdentity,
      rateLimit: { check: async () => ({ allowed: false, retryAfterMs: 2_000 }) },
      readSession,
    });

    const response = await handler(
      new NextRequest('https://admin.example.com/api/auth/session', {
        headers: { cookie: 'wallet-test-session=session-1' },
      }),
    );

    expect(response.status).toBe(429);
    expect(readSession).not.toHaveBeenCalled();
  });
});

async function signRateLimitIdentity(input: {
  readonly audience: string;
  readonly identity: string;
  readonly method: string;
  readonly secret: string;
  readonly timestamp: number;
  readonly url: string;
}): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(input.secret),
    { hash: 'SHA-256', name: 'HMAC' },
    false,
    ['sign'],
  );
  const payload = createRateLimitIdentitySignaturePayload(input);
  const signature = new Uint8Array(
    await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload)),
  );
  return btoa(String.fromCharCode(...signature))
    .replace(/\+/gu, '-')
    .replace(/\//gu, '_')
    .replace(/=+$/u, '');
}

describe('session cookie mutation safety', () => {
  it('logout callback이 실패하면 cookie를 유지한다', async () => {
    const handler = createLogoutHandler({
      cookie: testCookie,
      logout: async () => {
        throw new Error('vault unavailable');
      },
    });
    const request = new NextRequest('https://admin.example.com/api/auth/logout', {
      method: 'POST',
      headers: {
        cookie: 'wallet-test-session=session-1',
        origin: 'https://admin.example.com',
      },
    });

    const response = await handler(request);

    expect(response.status).toBe(500);
    expect(response.headers.get('set-cookie')).toBeNull();
  });

  it('best-effort logout은 callback이 실패해도 stateless session cookie를 삭제한다', async () => {
    const handler = createLogoutHandler({
      cookie: testCookie,
      clearCookieOnError: true,
      logout: async () => {
        throw new Error('revoke unavailable');
      },
    });
    const request = new NextRequest('https://admin.example.com/api/auth/logout', {
      method: 'POST',
      headers: {
        cookie: 'wallet-test-session=session-1',
        origin: 'https://admin.example.com',
      },
    });

    const response = await handler(request);

    expect(response.status).toBe(204);
    expect(response.headers.get('set-cookie')).toContain('wallet-test-session=');
    expect(response.headers.get('set-cookie')).toContain('Max-Age=0');
  });

  it('logout callback이 성공하면 stateless session cookie를 삭제한다', async () => {
    const logout = vi.fn(async () => undefined);
    const handler = createLogoutHandler({
      cookie: testCookie,
      logout,
    });
    const request = new NextRequest('https://admin.example.com/api/auth/logout', {
      method: 'POST',
      headers: {
        cookie: 'wallet-test-session=session-1',
        origin: 'https://admin.example.com',
      },
    });

    const response = await handler(request);

    expect(response.status).toBe(204);
    expect(logout).toHaveBeenCalledWith('session-1');
    expect(response.headers.get('set-cookie')).toContain('wallet-test-session=');
    expect(response.headers.get('set-cookie')).toContain('Max-Age=0');
  });

  it('stateless logout은 완료 시점에 session cookie를 삭제한다', async () => {
    let finishLogout: (() => void) | undefined;
    const logoutGate = new Promise<void>((resolve) => {
      finishLogout = resolve;
    });
    const logoutHandler = createLogoutHandler({
      cookie: testCookie,
      logout: () => logoutGate,
    });
    const loginHandler = createLoginHandler({
      cookie: testCookie,
      rateLimit: allowAllRateLimit,
      rateLimitIdentity: testRateLimitIdentity,
      login: async () => ({ sessionId: 'new-session-id', body: { name: 'admin' } }),
    });

    const oldLogout = logoutHandler(
      new NextRequest('https://admin.example.com/api/auth/logout', {
        method: 'POST',
        headers: {
          cookie: 'wallet-test-session=old-session-id',
          origin: 'https://admin.example.com',
        },
      }),
    );
    await Promise.resolve();

    const newLogin = await loginHandler(
      new NextRequest('https://admin.example.com/api/auth/login', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          cookie: 'wallet-test-session=old-session-id',
          origin: 'https://admin.example.com',
        },
        body: '{}',
      }),
    );
    expect(newLogin.headers.get('set-cookie')).toContain('wallet-test-session=c1%3Anew-session-id');

    finishLogout?.();
    const lateLogout = await oldLogout;

    expect(lateLogout.status).toBe(204);
    expect(lateLogout.headers.get('set-cookie')).toContain('Max-Age=0');
  });

  it('늦게 완료된 unauthenticated session 응답이 더 최근 login cookie를 삭제할 수 없다', async () => {
    let finishSessionRead:
      | ((result: {
          readonly authenticated: false;
          readonly body: { authenticated: false };
        }) => void)
      | undefined;
    const sessionRead = new Promise<{
      readonly authenticated: false;
      readonly body: { readonly authenticated: false };
    }>((resolve) => {
      finishSessionRead = resolve;
    });
    const sessionHandler = createSessionHandler({
      cookie: testCookie,
      rateLimit: allowAllRateLimit,
      rateLimitIdentity: testRateLimitIdentity,
      readSession: () => sessionRead,
    });
    const loginHandler = createLoginHandler({
      cookie: testCookie,
      rateLimit: allowAllRateLimit,
      rateLimitIdentity: testRateLimitIdentity,
      login: async () => ({ sessionId: 'new-session-id', body: { name: 'admin' } }),
    });

    const oldSessionCheck = sessionHandler(
      new NextRequest('https://admin.example.com/api/auth/session', {
        headers: { cookie: 'wallet-test-session=old-session-id' },
      }),
    );
    await Promise.resolve();
    const newLogin = await loginHandler(
      new NextRequest('https://admin.example.com/api/auth/login', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          cookie: 'wallet-test-session=old-session-id',
          origin: 'https://admin.example.com',
        },
        body: '{}',
      }),
    );
    expect(newLogin.headers.get('set-cookie')).toContain('wallet-test-session=c1%3Anew-session-id');

    finishSessionRead?.({ authenticated: false, body: { authenticated: false } });
    const lateSessionCheck = await oldSessionCheck;

    expect(lateSessionCheck.status).toBe(200);
    expect(lateSessionCheck.headers.get('set-cookie')).toBeNull();
  });

  it('gateway sessionExpired 응답은 stateless session cookie를 삭제한다', async () => {
    const handlers = createGatewayHandlers({
      cookie: testCookie,
      rateLimit: allowAllRateLimit,
      rateLimitIdentity: testRateLimitIdentity,
      gateway: {
        handle: async () => ({
          response: Response.json(
            {
              error: {
                code: 'SESSION_EXPIRED',
                message: '로그인 세션이 만료되었습니다.',
                status: 401,
                retryable: false,
              },
            },
            { status: 401 },
          ),
          sessionExpired: true,
        }),
      },
    });
    const request = new NextRequest('https://admin.example.com/api/gateway/accounts', {
      headers: { cookie: 'wallet-test-session=stale-session' },
    });

    const response = await handlers.GET(request, { params: { path: ['accounts'] } });

    expect(response.status).toBe(401);
    expect(response.headers.get('set-cookie')).toContain('Max-Age=0');
  });

  it('gateway refresh가 반환한 새 stateless session을 cookie에 반영한다', async () => {
    const handlers = createGatewayHandlers({
      cookie: testCookie,
      rateLimit: allowAllRateLimit,
      rateLimitIdentity: testRateLimitIdentity,
      gateway: {
        handle: async () => ({
          response: Response.json({ ok: true }),
          sessionExpired: false,
          sessionId: 'new-encrypted-session-value',
        }),
      },
    });
    const request = new NextRequest('https://admin.example.com/api/gateway/accounts', {
      headers: { cookie: 'wallet-test-session=old-encrypted-session-value' },
    });

    const response = await handlers.GET(request, { params: { path: ['accounts'] } });

    expect(response.status).toBe(200);
    expect(response.headers.get('set-cookie')).toContain(
      'wallet-test-session=c1%3Anew-encrypted-session-value',
    );
  });
});
