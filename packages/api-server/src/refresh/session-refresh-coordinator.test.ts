import { describe, expect, it, vi } from 'vitest';

import { InMemoryDistributedLock } from '../lock/distributed-lock';
import { InMemorySessionVault } from '../session/in-memory-session-vault';
import type { SessionVault, TokenSet } from '../session/session.types';
import {
  RefreshTemporarilyUnavailableError,
  SessionExpiredError,
  SessionRefreshCoordinator,
} from './session-refresh-coordinator';

const sessionId = 's'.repeat(43);
const initialTokens: TokenSet = { accessToken: 'access-1', refreshToken: 'refresh-1' };

describe('SessionRefreshCoordinator', () => {
  it('emits privacy-safe refresh and wait observations', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    const observations: unknown[] = [];
    const coordinator = new SessionRefreshCoordinator({
      vault,
      lock: new InMemoryDistributedLock(),
      refresher: {
        refresh: async () => ({ accessToken: 'access-2', refreshToken: 'refresh-2' }),
      },
      observe: (observation) => {
        observations.push(observation);
      },
      pollIntervalMs: 1,
      lockTtlMs: 1_000,
      refreshTimeoutMs: 500,
    });

    await expect(coordinator.waitForInFlight(sessionId, 1)).resolves.toBeNull();
    await expect(coordinator.refresh(sessionId, 1)).resolves.toMatchObject({ version: 2 });

    expect(observations).toEqual([
      expect.objectContaining({ name: 'refresh.wait.completed', outcome: 'not_active' }),
      expect.objectContaining({ name: 'refresh.completed', outcome: 'success' }),
    ]);
    for (const observation of observations) {
      expect(observation).not.toHaveProperty('sessionId');
      expect(observation).not.toHaveProperty('tokens');
      expect(observation).not.toHaveProperty('error');
    }
  });

  it('performs one refresh for 20 concurrent requests across two instances', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    const lock = new InMemoryDistributedLock();
    const refresh = vi.fn(async () => {
      await wait(10);
      return { accessToken: 'access-2', refreshToken: 'refresh-2' };
    });
    const first = createCoordinator(vault, lock, refresh);
    const second = createCoordinator(vault, lock, refresh);

    const results = await Promise.all(
      Array.from({ length: 20 }, (_, index) =>
        (index % 2 === 0 ? first : second).refresh(sessionId, 1),
      ),
    );

    expect(refresh).toHaveBeenCalledOnce();
    expect(results.every((session) => session.version === 2)).toBe(true);
    expect(results.every((session) => session.tokens.accessToken === 'access-2')).toBe(true);
  });

  it('forwards the initiating request metadata to the shared refresh operation', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    const refresh = vi.fn(async () => ({
      accessToken: 'access-2',
      refreshToken: 'refresh-2',
    }));
    const coordinator = createCoordinator(vault, new InMemoryDistributedLock(), refresh);
    const metadata = { clientIp: '203.0.113.10', userAgent: 'Wallet Browser/1.0' };

    await coordinator.refresh(sessionId, 1, metadata);

    expect(refresh).toHaveBeenCalledWith(initialTokens, expect.any(AbortSignal), metadata);
  });

  it('retains the session on transient refresh failures', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    const cause = new Error('network');
    const coordinator = createCoordinator(vault, new InMemoryDistributedLock(), async () => {
      throw cause;
    });

    await expect(coordinator.refresh(sessionId, 1)).rejects.toBeInstanceOf(
      RefreshTemporarilyUnavailableError,
    );
    expect(await vault.read(sessionId)).toMatchObject({ version: 1, tokens: initialTokens });
  });

  it('deletes the observed session version on a terminal failure', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    const terminal = Object.assign(new Error('expired'), { code: '4017' });
    const coordinator = createCoordinator(
      vault,
      new InMemoryDistributedLock(),
      async () => {
        throw terminal;
      },
      (error) => (isErrorWithCode(error, '4017') ? 'terminal' : 'transient'),
    );

    await expect(coordinator.refresh(sessionId, 1)).rejects.toBeInstanceOf(SessionExpiredError);
    expect(await vault.read(sessionId)).toBeNull();
  });

  it('returns one terminal refresh failure consistently to 20 waiters', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    const terminal = Object.assign(new Error('expired'), { code: '4018' });
    const refresh = vi.fn(async () => {
      await wait(10);
      throw terminal;
    });
    const coordinator = createCoordinator(vault, new InMemoryDistributedLock(), refresh, (error) =>
      isErrorWithCode(error, '4018') ? 'terminal' : 'transient',
    );

    const results = await Promise.allSettled(
      Array.from({ length: 20 }, () => coordinator.refresh(sessionId, 1)),
    );

    expect(refresh).toHaveBeenCalledOnce();
    expect(
      results.every(
        (result) => result.status === 'rejected' && result.reason instanceof SessionExpiredError,
      ),
    ).toBe(true);
    expect(await vault.read(sessionId)).toBeNull();
  });

  it('returns a newer session when refresh finished between the caller read and preflight wait', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    await vault.replaceTokens(sessionId, 1, {
      accessToken: 'access-2',
      refreshToken: 'refresh-2',
    });
    const coordinator = createCoordinator(vault, new InMemoryDistributedLock(), async () => ({
      accessToken: 'unused',
      refreshToken: 'unused',
    }));

    await expect(coordinator.waitForInFlight(sessionId, 1)).resolves.toMatchObject({
      version: 2,
      tokens: { accessToken: 'access-2' },
    });
  });

  it('does not treat the previous version lock as an in-flight refresh of the new version', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    const versionTwo = await vault.replaceTokens(sessionId, 1, {
      accessToken: 'access-2',
      refreshToken: 'refresh-2',
    });
    const lock = new InMemoryDistributedLock();
    const previousOwner = 'o'.repeat(43);
    await lock.acquire(`refresh:${sessionId}:1`, previousOwner, 1_000);
    const coordinator = createCoordinator(vault, lock, async () => ({
      accessToken: 'unused',
      refreshToken: 'unused',
    }));

    await expect(coordinator.waitForInFlight(sessionId, versionTwo.version)).resolves.toBeNull();
  });

  it('does not delete a newer session after a stale terminal failure', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    let rejectRefresh: ((reason: unknown) => void) | undefined;
    let markStarted: (() => void) | undefined;
    const started = new Promise<void>((resolve) => {
      markStarted = resolve;
    });
    const refreshPromise = new Promise<TokenSet>((_resolve, reject) => {
      rejectRefresh = reject;
    });
    const coordinator = createCoordinator(
      vault,
      new InMemoryDistributedLock(),
      async () => {
        markStarted?.();
        return refreshPromise;
      },
      () => 'terminal',
    );

    const running = coordinator.refresh(sessionId, 1);
    await started;
    await vault.replaceTokens(sessionId, 1, {
      accessToken: 'access-from-newer-operation',
      refreshToken: 'refresh-from-newer-operation',
    });
    rejectRefresh?.(new Error('stale terminal failure'));

    await expect(running).resolves.toMatchObject({
      version: 2,
      tokens: { accessToken: 'access-from-newer-operation' },
    });
    expect(await vault.read(sessionId)).toMatchObject({ version: 2 });
  });

  it('aborts the actual refresh operation when its deadline is exceeded', async () => {
    const vault = createVault();
    await vault.create('member-1', initialTokens);
    const sawAbort = vi.fn();
    const coordinator = new SessionRefreshCoordinator({
      vault,
      lock: new InMemoryDistributedLock(),
      refresher: {
        refresh: (_tokens, signal) =>
          new Promise((_resolve, reject) => {
            signal.addEventListener(
              'abort',
              () => {
                sawAbort(signal.reason);
                reject(signal.reason);
              },
              { once: true },
            );
          }),
      },
      pollIntervalMs: 1,
      lockTtlMs: 100,
      refreshTimeoutMs: 10,
      waitTimeoutMs: 200,
    });

    await expect(coordinator.refresh(sessionId, 1)).rejects.toBeInstanceOf(
      RefreshTemporarilyUnavailableError,
    );
    expect(sawAbort).toHaveBeenCalledOnce();
    expect(await vault.read(sessionId)).toMatchObject({ version: 1 });
  });
});

function createVault(): InMemorySessionVault {
  return new InMemorySessionVault({ createSessionId: () => sessionId });
}

function createCoordinator(
  vault: SessionVault,
  lock: InMemoryDistributedLock,
  refresh: (tokens: TokenSet) => Promise<TokenSet>,
  classifyRefreshError: (error: unknown) => 'terminal' | 'transient' = () => 'transient',
): SessionRefreshCoordinator {
  return new SessionRefreshCoordinator({
    vault,
    lock,
    refresher: { refresh },
    classifyRefreshError,
    pollIntervalMs: 1,
    lockTtlMs: 1_000,
    refreshTimeoutMs: 500,
    waitTimeoutMs: 2_000,
  });
}

function isErrorWithCode(value: unknown, code: string): boolean {
  return value instanceof Error && 'code' in value && value.code === code;
}

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
