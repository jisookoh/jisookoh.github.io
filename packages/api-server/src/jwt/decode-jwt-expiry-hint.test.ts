import { describe, expect, it } from 'vitest';

import { decodeJwtExpiryHint } from './decode-jwt-expiry-hint';

describe('decodeJwtExpiryHint', () => {
  it('returns exp in epoch milliseconds', () => {
    const payload = Buffer.from(JSON.stringify({ exp: 1_800_000_000 })).toString('base64url');
    expect(decodeJwtExpiryHint(`ignored.${payload}.ignored`)).toBe(1_800_000_000_000);
  });

  it('rejects malformed tokens and missing expiry', () => {
    expect(decodeJwtExpiryHint('not-a-jwt')).toBeUndefined();
    const payload = Buffer.from(JSON.stringify({ sub: 'one' })).toString('base64url');
    expect(decodeJwtExpiryHint(`x.${payload}.x`)).toBeUndefined();
  });
});
