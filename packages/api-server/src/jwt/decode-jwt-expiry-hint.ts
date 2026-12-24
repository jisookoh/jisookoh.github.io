/**
 * Decodes an untrusted JWT `exp` solely as a proactive refresh scheduling hint.
 * This function does not validate signatures, issuer, audience, algorithm, or nbf.
 */
export function decodeJwtExpiryHint(token: string): number | undefined {
  if (token.length === 0 || token.length > 65_536) {
    return undefined;
  }

  const parts = token.split('.');
  const encodedPayload = parts[1];
  if (parts.length !== 3 || encodedPayload === undefined || encodedPayload.length === 0) {
    return undefined;
  }

  try {
    const parsed: unknown = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (!isRecord(parsed) || typeof parsed.exp !== 'number' || !Number.isFinite(parsed.exp)) {
      return undefined;
    }
    if (parsed.exp <= 0 || parsed.exp > Number.MAX_SAFE_INTEGER / 1_000) {
      return undefined;
    }
    return parsed.exp * 1_000;
  } catch {
    return undefined;
  }
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
