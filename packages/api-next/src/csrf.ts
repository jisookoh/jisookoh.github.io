const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

export type CsrfFailureReason =
  | 'CROSS_SITE_REQUEST'
  | 'INVALID_ALLOWED_ORIGIN'
  | 'INVALID_SOURCE_ORIGIN'
  | 'MISSING_SOURCE_ORIGIN'
  | 'ORIGIN_NOT_ALLOWED';

export type CsrfValidationResult =
  { readonly ok: true } | { readonly ok: false; readonly reason: CsrfFailureReason };

export interface CsrfValidationOptions {
  /** request URL의 origin 외에 허용할 명시적인 origin 목록이다. */
  readonly allowedOrigins?: readonly string[];
  /** 테스트나 비브라우저 연동처럼 Origin/Referer가 없는 요청을 허용한다. 기본값은 false다. */
  readonly allowMissingSource?: boolean;
}

function parseOrigin(value: string): string | null {
  try {
    const url = new URL(value);

    if ((url.protocol !== 'http:' && url.protocol !== 'https:') || url.username || url.password) {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}

export function validateCsrfRequest(
  request: Pick<Request, 'headers' | 'method' | 'url'>,
  options: CsrfValidationOptions = {},
): CsrfValidationResult {
  if (SAFE_METHODS.has(request.method.toUpperCase())) {
    return { ok: true };
  }

  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return { ok: false, reason: 'CROSS_SITE_REQUEST' };
  }

  const requestOrigin = parseOrigin(request.url);
  if (!requestOrigin) {
    return { ok: false, reason: 'INVALID_SOURCE_ORIGIN' };
  }

  const allowedOrigins = new Set<string>([requestOrigin]);
  for (const value of options.allowedOrigins ?? []) {
    const origin = parseOrigin(value);
    if (!origin) {
      return { ok: false, reason: 'INVALID_ALLOWED_ORIGIN' };
    }
    allowedOrigins.add(origin);
  }

  const originHeader = request.headers.get('origin');
  const refererHeader = request.headers.get('referer');
  const sourceValue = originHeader ?? refererHeader;

  if (!sourceValue) {
    return options.allowMissingSource
      ? { ok: true }
      : { ok: false, reason: 'MISSING_SOURCE_ORIGIN' };
  }

  if (sourceValue === 'null') {
    return { ok: false, reason: 'INVALID_SOURCE_ORIGIN' };
  }

  const sourceOrigin = parseOrigin(sourceValue);
  if (!sourceOrigin) {
    return { ok: false, reason: 'INVALID_SOURCE_ORIGIN' };
  }

  return allowedOrigins.has(sourceOrigin)
    ? { ok: true }
    : { ok: false, reason: 'ORIGIN_NOT_ALLOWED' };
}
