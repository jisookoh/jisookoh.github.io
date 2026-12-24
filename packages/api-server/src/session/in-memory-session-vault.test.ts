import { describe, expect, it } from 'vitest';

import { InMemorySessionVault } from './in-memory-session-vault';
import { SessionVersionConflictError } from './session.types';

const sessionId = 'a'.repeat(43);
const initialTokens = { accessToken: 'access-1', refreshToken: 'refresh-1' };

describe('InMemorySessionVault', () => {
  it('creates isolated copies and applies version compare-and-set', async () => {
    const vault = new InMemorySessionVault({ createSessionId: () => sessionId });
    const created = await vault.create('member-1', initialTokens);

    expect(created.version).toBe(1);
    const replaced = await vault.replaceTokens(sessionId, 1, {
      accessToken: 'access-2',
      refreshToken: 'refresh-2',
    });
    expect(replaced.version).toBe(2);
    await expect(vault.replaceTokens(sessionId, 1, initialTokens)).rejects.toBeInstanceOf(
      SessionVersionConflictError,
    );
    expect(await vault.deleteIfVersion(sessionId, 1)).toBe(false);
    expect(await vault.deleteIfVersion(sessionId, 2)).toBe(true);
  });

  it('expires sessions by TTL', async () => {
    let now = 1_000;
    const vault = new InMemorySessionVault({
      createSessionId: () => sessionId,
      now: () => now,
      sessionTtlMs: 100,
    });
    await vault.create('member-1', initialTokens);
    now = 1_050;
    await vault.replaceTokens(sessionId, 1, {
      accessToken: 'access-2',
      refreshToken: 'refresh-2',
    });
    now = 1_101;
    expect(await vault.read(sessionId)).toBeNull();
  });
});
