import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  assertRateLimitDecision,
  createDevelopmentLayeredRateLimitGuard,
  createDevelopmentInMemoryRateLimitGuard,
  createInMemoryLayeredRateLimitGuard,
  type RateLimitContext,
} from './rate-limit';

afterEach(() => {
  vi.unstubAllEnvs();
});

function context(resource: string): RateLimitContext {
  const request = new Request(`https://admin.example.com${resource}`);
  return {
    scope: 'gateway',
    method: 'GET',
    resource,
    request,
    clientIdentity: 'verified-client',
  };
}

describe('createDevelopmentInMemoryRateLimitGuard', () => {
  it('운영 환경에서는 생성할 수 없다', () => {
    vi.stubEnv('NODE_ENV', 'production');

    expect(() =>
      createDevelopmentInMemoryRateLimitGuard({
        limit: 1,
        windowMs: 1_000,
        maxEntries: 1,
        key: () => 'test',
      }),
    ).toThrow('운영용 RateLimitGuard');
  });

  it('fixed window 한도와 남은 대기 시간을 반환한다', async () => {
    let now = 1_000;
    const guard = createDevelopmentInMemoryRateLimitGuard({
      limit: 2,
      windowMs: 1_000,
      maxEntries: 10,
      key: (value) => value.resource,
      now: () => now,
    });

    await expect(guard.check(context('/api/gateway/accounts'))).resolves.toEqual({
      allowed: true,
    });
    await expect(guard.check(context('/api/gateway/accounts'))).resolves.toEqual({
      allowed: true,
    });
    await expect(guard.check(context('/api/gateway/accounts'))).resolves.toEqual({
      allowed: false,
      retryAfterMs: 1_000,
    });

    now = 2_000;
    await expect(guard.check(context('/api/gateway/accounts'))).resolves.toEqual({
      allowed: true,
    });
  });

  it('entry 수를 제한하고 가장 오래된 key를 제거한다', async () => {
    const guard = createDevelopmentInMemoryRateLimitGuard({
      limit: 1,
      windowMs: 60_000,
      maxEntries: 2,
      key: (value) => value.resource,
      now: () => 1_000,
    });

    await guard.check(context('/one'));
    await guard.check(context('/two'));
    await guard.check(context('/three'));

    await expect(guard.check(context('/one'))).resolves.toEqual({ allowed: true });
  });
});

describe('layered rate limit guard', () => {
  it('운영에서도 bounded process-local aggregate 제한을 적용한다', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    const guard = createInMemoryLayeredRateLimitGuard({
      clientLimit: 2,
      aggregateLimit: 2,
      windowMs: 60_000,
      maxClientEntries: 10,
      clientKey: (value) => value.clientIdentity,
      now: () => 1_000,
    });

    await expect(guard.check(context('/api/auth/login'))).resolves.toEqual({ allowed: true });
    await expect(guard.check(context('/api/auth/login'))).resolves.toEqual({
      allowed: true,
    });
    await expect(guard.check(context('/api/auth/login'))).resolves.toEqual({
      allowed: false,
      retryAfterMs: 60_000,
    });
  });

  it('개발 layered guard는 aggregate가 열리면 새 client entry를 만들지 않는다', async () => {
    const guard = createDevelopmentLayeredRateLimitGuard({
      clientLimit: 2,
      aggregateLimit: 2,
      windowMs: 60_000,
      maxClientEntries: 10,
      clientKey: (value) => value.clientIdentity,
      now: () => 1_000,
    });

    await expect(guard.check(context('/one'))).resolves.toEqual({ allowed: true });
    await expect(guard.check(context('/two'))).resolves.toEqual({ allowed: true });
    await expect(
      guard.check({ ...context('/three'), clientIdentity: 'new-client' }),
    ).resolves.toEqual({ allowed: false, retryAfterMs: 60_000 });
  });
});

describe('assertRateLimitDecision', () => {
  it('잘못된 Retry-After를 fail-closed 오류로 거부한다', () => {
    expect(() =>
      assertRateLimitDecision({ allowed: false, retryAfterMs: Number.POSITIVE_INFINITY }),
    ).toThrow('retryAfterMs');
  });
});
