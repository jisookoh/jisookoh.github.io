import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  createDevelopmentRateLimitIdentityResolver,
  createHmacRateLimitIdentityResolver,
  createProxyRateLimitIdentityResolver,
  createRateLimitIdentitySignaturePayload,
} from './rate-limit-identity';

afterEach(() => {
  vi.unstubAllEnvs();
});

const secret = 'a-production-secret-with-at-least-32-bytes';
const timestamp = 1_700_000_000_000;
const url = 'https://admin.example.com/api/auth/login?ignored=true';
const audience = 'wallet:paymelo:production';

describe('createProxyRateLimitIdentityResolver', () => {
  const request = new Request(url, {
    headers: { 'x-forwarded-for': '192.0.2.4, 198.51.100.25' },
  });

  it('configured deployment can select the first forwarded IP', async () => {
    const resolver = createProxyRateLimitIdentityResolver({
      forwardedForSelection: 'first',
    });

    await expect(resolver.resolve(request)).resolves.toBe('192.0.2.4');
  });

  it('keeps the last forwarded IP as the backward-compatible default', async () => {
    await expect(createProxyRateLimitIdentityResolver().resolve(request)).resolves.toBe(
      '198.51.100.25',
    );
  });
});

describe('createHmacRateLimitIdentityResolver', () => {
  it('edge가 method와 pathname에 묶어 서명한 identity만 허용한다', async () => {
    const identity = 'edge-client-123';
    const signature = await sign(
      createRateLimitIdentitySignaturePayload({
        audience,
        identity,
        method: 'POST',
        timestamp,
        url,
      }),
    );
    const resolver = createHmacRateLimitIdentityResolver({
      audience,
      secret,
      now: () => timestamp,
    });
    const request = new Request(url, {
      method: 'POST',
      headers: {
        'x-wallet-client-id': identity,
        'x-wallet-client-signature': signature,
        'x-wallet-client-timestamp': String(timestamp),
      },
    });

    await expect(resolver.resolve(request)).resolves.toBe(identity);
  });

  it('서명되지 않은 forwarded header와 위조 identity를 거부한다', async () => {
    const resolver = createHmacRateLimitIdentityResolver({
      audience,
      secret,
      now: () => timestamp,
    });
    const request = new Request(url, {
      method: 'POST',
      headers: {
        'x-forwarded-for': '203.0.113.10',
        'x-wallet-client-id': 'attacker',
        'x-wallet-client-signature': 'A'.repeat(43),
        'x-wallet-client-timestamp': String(timestamp),
      },
    });

    await expect(resolver.resolve(request)).rejects.toThrow('서명이 올바르지');
  });

  it('허용 시각을 벗어난 서명을 거부한다', async () => {
    const identity = 'edge-client-123';
    const signature = await sign(
      createRateLimitIdentitySignaturePayload({
        audience,
        identity,
        method: 'POST',
        timestamp,
        url,
      }),
    );
    const resolver = createHmacRateLimitIdentityResolver({
      secret,
      audience,
      maxClockSkewMs: 1_000,
      now: () => timestamp + 1_001,
    });
    const request = new Request(url, {
      method: 'POST',
      headers: {
        'x-wallet-client-id': identity,
        'x-wallet-client-signature': signature,
        'x-wallet-client-timestamp': String(timestamp),
      },
    });

    await expect(resolver.resolve(request)).rejects.toThrow('만료');
  });

  it('다른 app audience와 origin으로의 서명 replay를 거부한다', async () => {
    const identity = 'edge-client-123';
    const signature = await sign(
      createRateLimitIdentitySignaturePayload({
        audience,
        identity,
        method: 'POST',
        timestamp,
        url,
      }),
    );
    const headers = {
      'x-wallet-client-id': identity,
      'x-wallet-client-signature': signature,
      'x-wallet-client-timestamp': String(timestamp),
    };

    const otherAudience = createHmacRateLimitIdentityResolver({
      audience: 'wallet:settlement:production',
      secret,
      now: () => timestamp,
    });
    await expect(
      otherAudience.resolve(new Request(url, { method: 'POST', headers })),
    ).rejects.toThrow('서명이 올바르지');

    const sameAudience = createHmacRateLimitIdentityResolver({
      audience,
      secret,
      now: () => timestamp,
    });
    await expect(
      sameAudience.resolve(
        new Request('https://other.example.com/api/auth/login', { method: 'POST', headers }),
      ),
    ).rejects.toThrow('서명이 올바르지');
  });
});

describe('createDevelopmentRateLimitIdentityResolver', () => {
  it('production fallback 생성을 거부한다', () => {
    vi.stubEnv('NODE_ENV', 'production');
    expect(() => createDevelopmentRateLimitIdentityResolver()).toThrow(
      '검증된 RateLimitIdentityResolver',
    );
  });
});

async function sign(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { hash: 'SHA-256', name: 'HMAC' },
    false,
    ['sign'],
  );
  const signature = new Uint8Array(
    await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload)),
  );
  return btoa(String.fromCharCode(...signature))
    .replace(/\+/gu, '-')
    .replace(/\//gu, '_')
    .replace(/=+$/u, '');
}
