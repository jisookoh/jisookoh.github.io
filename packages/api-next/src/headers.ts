const BLOCKED_REQUEST_HEADERS = new Set([
  'authorization',
  'connection',
  'cookie',
  'host',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'refresh-token',
  'refreshtoken',
  'set-cookie',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
  'x-forwarded-for',
  'x-forwarded-host',
  'x-forwarded-proto',
]);

const BLOCKED_RESPONSE_HEADERS = new Set([
  'authorization',
  'connection',
  'cookie',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'refresh-token',
  'refreshtoken',
  'set-cookie',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
]);

export const DEFAULT_GATEWAY_REQUEST_HEADER_ALLOWLIST = [
  'accept',
  'accept-language',
  'content-type',
  'idempotency-key',
  'if-match',
  'if-none-match',
  'x-request-id',
] as const;

export const DEFAULT_GATEWAY_RESPONSE_HEADER_ALLOWLIST = [
  'content-disposition',
  'content-type',
  'etag',
  'last-modified',
  'retry-after',
  'x-request-id',
  'x-trace-id',
] as const;

function createAllowlist(values: readonly string[], blocked: ReadonlySet<string>): Set<string> {
  const allowlist = new Set<string>();

  for (const value of values) {
    const name = value.trim().toLowerCase();
    if (!name || blocked.has(name)) {
      throw new Error(`허용할 수 없는 HTTP 헤더입니다: ${value}`);
    }
    allowlist.add(name);
  }

  return allowlist;
}

function copyAllowedHeaders(
  source: Headers,
  allowlist: ReadonlySet<string>,
  blocked: ReadonlySet<string>,
): Headers {
  const result = new Headers();

  source.forEach((value, originalName) => {
    const name = originalName.toLowerCase();
    if (allowlist.has(name) && !blocked.has(name)) {
      result.set(name, value);
    }
  });

  return result;
}

export function hasClientSuppliedCredentialHeader(headers: Headers): boolean {
  return (
    headers.has('authorization') ||
    headers.has('proxy-authorization') ||
    headers.has('refresh-token') ||
    headers.has('refreshtoken')
  );
}

export function selectGatewayRequestHeaders(
  headers: Headers,
  allowedNames: readonly string[] = DEFAULT_GATEWAY_REQUEST_HEADER_ALLOWLIST,
): Headers {
  return copyAllowedHeaders(
    headers,
    createAllowlist(allowedNames, BLOCKED_REQUEST_HEADERS),
    BLOCKED_REQUEST_HEADERS,
  );
}

export function selectGatewayResponseHeaders(
  headers: Headers,
  allowedNames: readonly string[] = DEFAULT_GATEWAY_RESPONSE_HEADER_ALLOWLIST,
): Headers {
  const result = copyAllowedHeaders(
    headers,
    createAllowlist(allowedNames, BLOCKED_RESPONSE_HEADERS),
    BLOCKED_RESPONSE_HEADERS,
  );
  result.set('cache-control', 'no-store');
  result.set('pragma', 'no-cache');
  return result;
}
