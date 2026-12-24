import { describe, expect, it, vi } from 'vitest';

import { createFetchAuthProvider } from './fetch-auth-provider';
import { mergeTokenRefresh } from './auth.types';

describe('auth helpers', () => {
  it('supports optional refresh-token rotation', () => {
    const current = { accessToken: 'access-1', refreshToken: 'refresh-1' };
    expect(mergeTokenRefresh(current, { accessToken: 'access-2' })).toEqual({
      accessToken: 'access-2',
      refreshToken: 'refresh-1',
    });
    expect(
      mergeTokenRefresh(current, { accessToken: 'access-2', refreshToken: 'refresh-2' }),
    ).toEqual({ accessToken: 'access-2', refreshToken: 'refresh-2' });
  });

  it('does not carry expiry hints across rotated token values', () => {
    const current = {
      accessToken: 'access-1',
      refreshToken: 'refresh-1',
      accessTokenExpiresAt: 1_000,
      refreshTokenExpiresAt: 2_000,
    };

    expect(mergeTokenRefresh(current, { accessToken: 'access-2' })).toEqual({
      accessToken: 'access-2',
      refreshToken: 'refresh-1',
      refreshTokenExpiresAt: 2_000,
    });
    expect(
      mergeTokenRefresh(current, { accessToken: 'access-2', refreshToken: 'refresh-2' }),
    ).toEqual({
      accessToken: 'access-2',
      refreshToken: 'refresh-2',
    });
  });

  it('sends both expired access and refresh tokens only to the fixed refresh endpoint', async () => {
    const fetchMock = vi.fn<typeof fetch>(async (_input, init) => {
      const headers = new Headers(init?.headers);
      expect(init?.method).toBe('GET');
      expect(headers.get('authorization')).toBe('Bearer expired-access');
      expect(headers.get('refreshtoken')).toBe('refresh-secret');
      expect(init?.cache).toBe('no-store');
      return Response.json({ result: { accessToken: 'access-2' } });
    });
    const provider = createFetchAuthProvider<{ readonly email: string }, { readonly id: string }>({
      upstreamBaseUrl: 'https://api.example.test',
      loginPath: '/sign/login/admin',
      refreshPath: '/member/refresh/token',
      fetch: fetchMock,
      parseLogin: () => ({
        identity: { id: 'one' },
        tokens: { accessToken: 'access', refreshToken: 'refresh' },
      }),
      parseRefresh: (value) => {
        if (
          !isRecord(value) ||
          !isRecord(value.result) ||
          typeof value.result.accessToken !== 'string'
        ) {
          throw new TypeError('invalid');
        }
        return { accessToken: value.result.accessToken };
      },
    });

    await expect(
      provider.refresh(
        { accessToken: 'expired-access', refreshToken: 'refresh-secret' },
        new AbortController().signal,
      ),
    ).resolves.toEqual({ accessToken: 'access-2', refreshToken: 'refresh-secret' });
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
      'https://api.example.test/member/refresh/token',
    );
  });

  it('propagates refresh cancellation to the upstream fetch', async () => {
    const observedAbort = vi.fn();
    const fetchMock = vi.fn<typeof fetch>(
      (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener(
            'abort',
            () => {
              observedAbort(init.signal?.reason);
              reject(init.signal?.reason);
            },
            { once: true },
          );
        }),
    );
    const provider = createFetchAuthProvider<undefined, undefined>({
      upstreamBaseUrl: 'https://api.example.test',
      loginPath: '/sign/login/admin',
      refreshPath: '/member/refresh/token',
      fetch: fetchMock,
      parseLogin: () => ({
        identity: undefined,
        tokens: { accessToken: 'access', refreshToken: 'refresh' },
      }),
      parseRefresh: () => ({ accessToken: 'unused' }),
    });
    const controller = new AbortController();
    const reason = new DOMException('refresh cancelled', 'AbortError');
    const refresh = provider.refresh(
      { accessToken: 'expired-access', refreshToken: 'refresh-secret' },
      controller.signal,
    );

    controller.abort(reason);

    await expect(refresh).rejects.toMatchObject({ code: 'AUTH_UPSTREAM_ERROR', status: 503 });
    expect(observedAbort).toHaveBeenCalledWith(reason);
  });

  it('supports POST refresh, verified request metadata, and logout revocation', async () => {
    const calls: Array<{
      readonly headers: Headers;
      readonly method: string;
      readonly url: string;
    }> = [];
    const fetchMock = vi.fn<typeof fetch>(async (input, init) => {
      const headers = new Headers(init?.headers);
      calls.push({ headers, method: init?.method ?? '', url: String(input) });
      return Response.json({ code: 2000, result: null });
    });
    const provider = createFetchAuthProvider<undefined, undefined>({
      upstreamBaseUrl: 'https://api.example.test',
      loginPath: '/auth/login',
      refreshPath: '/auth/refresh',
      refreshMethod: 'POST',
      logoutPath: '/auth/logout',
      fetch: fetchMock,
      parseLogin: () => ({
        identity: undefined,
        tokens: { accessToken: 'access', refreshToken: 'refresh' },
      }),
      parseRefresh: () => ({ accessToken: 'access-2' }),
      parseLogout: () => undefined,
    });
    const metadata = { clientIp: '203.0.113.10', userAgent: 'Wallet Browser/1.0' };

    await provider.refresh(
      { accessToken: 'access-1', refreshToken: 'refresh-1' },
      new AbortController().signal,
      metadata,
    );
    await provider.revoke?.('refresh-2', metadata);

    expect(calls).toHaveLength(2);
    expect(calls[0]?.method).toBe('POST');
    expect(calls[0]?.url).toBe('https://api.example.test/auth/refresh');
    expect(calls[0]?.headers.get('x-forwarded-for')).toBe('203.0.113.10');
    expect(calls[0]?.headers.get('user-agent')).toBe('Wallet Browser/1.0');
    expect(calls[1]?.method).toBe('POST');
    expect(calls[1]?.url).toBe('https://api.example.test/auth/logout');
    expect(calls[1]?.headers.get('refreshtoken')).toBe('refresh-2');
  });
});

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
