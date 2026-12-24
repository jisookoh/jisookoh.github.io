import { describe, expect, it } from 'vitest';
import { NextResponse } from 'next/server';

import {
  clearSessionCookie,
  readSessionCookie,
  resolveSessionCookieConfig,
  setSessionCookie,
} from './cookie';

describe('resolveSessionCookieConfig', () => {
  it('보안 cookie 기본값을 고정한다', () => {
    expect(
      resolveSessionCookieConfig({
        name: '__Host-wallet-paymelo-session',
        maxAgeSeconds: 3_600,
        secure: true,
      }),
    ).toEqual({
      name: '__Host-wallet-paymelo-session',
      maxAgeSeconds: 3_600,
      secure: true,
      sameSite: 'lax',
      httpOnly: true,
      path: '/',
    });
  });

  it('__Host- cookie의 insecure 설정을 거부한다', () => {
    expect(() =>
      resolveSessionCookieConfig({
        name: '__Host-wallet-paymelo-session',
        maxAgeSeconds: 3_600,
        secure: false,
      }),
    ).toThrow('Secure');
  });

  it('큰 암호화 session을 여러 HttpOnly cookie로 나누고 다시 결합한다', () => {
    const config = resolveSessionCookieConfig({
      name: '__Host-wallet-paymelo-session',
      maxAgeSeconds: 3_600,
      secure: true,
    });
    const value = `v1.v1.${'a'.repeat(7_000)}`;
    const response = NextResponse.json({ ok: true });
    setSessionCookie(response, value, config);
    const stored = new Map(response.cookies.getAll().map((cookie) => [cookie.name, cookie]));

    expect(readSessionCookie({ get: (name) => stored.get(name) }, config)).toBe(value);
    expect(stored.get(config.name)?.httpOnly).toBe(true);
    expect(stored.get(config.name)?.secure).toBe(true);
  });

  it('logout 시 가능한 모든 session cookie 조각을 만료시킨다', () => {
    const config = resolveSessionCookieConfig({
      name: 'wallet-test-session',
      maxAgeSeconds: 3_600,
      secure: false,
    });
    const response = NextResponse.json({ ok: true });
    clearSessionCookie(response, config);

    expect(response.cookies.getAll()).toHaveLength(4);
    expect(response.cookies.getAll().every((cookie) => cookie.maxAge === 0)).toBe(true);
  });
});
