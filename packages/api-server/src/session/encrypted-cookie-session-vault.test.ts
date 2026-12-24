import { describe, expect, it } from 'vitest';

import { TokenCipher, deriveTokenCipherKey } from '../crypto/token-cipher';
import { EncryptedCookieSessionVault } from './encrypted-cookie-session-vault';

const secret = 'test-session-encryption-secret-that-is-long-enough';

function createVault(now: () => number = () => 1_000): EncryptedCookieSessionVault {
  return new EncryptedCookieSessionVault({
    cipher: new TokenCipher({
      currentKeyVersion: 'v1',
      keys: { v1: deriveTokenCipherKey(secret) },
    }),
    namespace: 'wallet:test',
    sessionTtlMs: 60_000,
    now,
  });
}

describe('EncryptedCookieSessionVault', () => {
  it('token을 인증 암호화된 opaque session 값으로 왕복한다', async () => {
    const vault = createVault();
    const created = await vault.create('admin@example.com', {
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
    });

    expect(created.sessionId).not.toContain('access-token');
    expect(created.sessionId).not.toContain('refresh-token');
    await expect(vault.read(created.sessionId)).resolves.toEqual(created);
  });

  it('refresh token 교체 시 새 cookie 값과 증가한 version을 발급한다', async () => {
    const vault = createVault();
    const created = await vault.create('admin@example.com', {
      accessToken: 'access-1',
      refreshToken: 'refresh-1',
    });
    const replaced = await vault.replaceTokens(created.sessionId, created.version, {
      accessToken: 'access-2',
      refreshToken: 'refresh-2',
    });

    expect(replaced.sessionId).not.toBe(created.sessionId);
    expect(replaced.version).toBe(2);
    await expect(vault.read(replaced.sessionId)).resolves.toEqual(replaced);
  });

  it('변조되거나 만료된 cookie는 session으로 인정하지 않는다', async () => {
    let now = 1_000;
    const vault = createVault(() => now);
    const created = await vault.create('admin@example.com', {
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
    });
    const tampered = `${created.sessionId.slice(0, -1)}x`;

    await expect(vault.read(tampered)).resolves.toBeNull();
    now = 61_001;
    await expect(vault.read(created.sessionId)).resolves.toBeNull();
  });

  it('알 수 없는 key version을 사용한 cookie도 fail-closed 처리한다', async () => {
    const vault = createVault();
    const created = await vault.create('admin@example.com', {
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
    });
    const unknownKeyVersion = created.sessionId.replace(/^v1\.v1\./u, 'v1.unknown.');

    await expect(vault.read(unknownKeyVersion)).resolves.toBeNull();
  });

  it('cookie 전체 크기를 제한한다', async () => {
    const vault = new EncryptedCookieSessionVault({
      cipher: new TokenCipher({
        currentKeyVersion: 'v1',
        keys: { v1: deriveTokenCipherKey(secret) },
      }),
      namespace: 'wallet:test',
      sessionTtlMs: 60_000,
      maxCookieValueBytes: 512,
    });

    await expect(
      vault.create('admin@example.com', {
        accessToken: 'a'.repeat(500),
        refreshToken: 'r'.repeat(500),
      }),
    ).rejects.toThrow('쿠키 크기 제한');
  });
});
