import { randomBytes } from 'node:crypto';

import { describe, expect, it } from 'vitest';

import { TokenCipher, TokenCipherError } from './token-cipher';

describe('TokenCipher', () => {
  it('encrypts with AES-GCM and binds ciphertext to session AAD', () => {
    const cipher = createCipher();
    const encrypted = cipher.encrypt('access-secret', 'session:one');

    expect(encrypted).not.toContain('access-secret');
    expect(cipher.decrypt(encrypted, 'session:one')).toBe('access-secret');
    expect(() => cipher.decrypt(encrypted, 'session:two')).toThrow(TokenCipherError);
  });

  it('detects tampering and can decrypt an older key version', () => {
    const oldKey = randomBytes(32).toString('base64url');
    const newKey = randomBytes(32).toString('base64url');
    const oldCipher = new TokenCipher({ currentKeyVersion: 'old', keys: { old: oldKey } });
    const encrypted = oldCipher.encrypt('refresh-secret', 'session');
    const rotatingCipher = new TokenCipher({
      currentKeyVersion: 'new',
      keys: { old: oldKey, new: newKey },
    });

    expect(rotatingCipher.decrypt(encrypted, 'session')).toBe('refresh-secret');

    const [version, iv, ciphertext] = encrypted.split('.');
    if (version === undefined || iv === undefined || ciphertext === undefined) {
      throw new Error('test ciphertext shape is invalid');
    }
    const tamperedBytes = Buffer.from(ciphertext, 'base64url');
    tamperedBytes[0] = (tamperedBytes[0] ?? 0) ^ 1;
    const tampered = `${version}.${iv}.${tamperedBytes.toString('base64url')}`;
    expect(() => rotatingCipher.decrypt(tampered, 'session')).toThrow(TokenCipherError);
  });
});

function createCipher(): TokenCipher {
  return new TokenCipher({
    currentKeyVersion: '2026-01',
    keys: { '2026-01': randomBytes(32) },
  });
}
