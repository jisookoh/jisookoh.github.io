import { isIP } from 'node:net';

const DEFAULT_MAX_CLOCK_SKEW_MS = 60_000;
const MIN_SECRET_LENGTH = 32;
const MAX_IDENTITY_LENGTH = 256;
const DEFAULT_HEADERS = {
  identity: 'x-wallet-client-id',
  signature: 'x-wallet-client-signature',
  timestamp: 'x-wallet-client-timestamp',
} as const;

export interface RateLimitIdentityRequest {
  readonly headers: Headers;
  readonly method: string;
  readonly url: string;
}

export interface RateLimitIdentityResolver {
  resolve(request: RateLimitIdentityRequest): Promise<string>;
}

export interface HmacRateLimitIdentityResolverOptions {
  readonly secret: string;
  /** app·environment별 고정 audience로 다른 BFF의 서명 replay를 막는다. */
  readonly audience: string;
  readonly identityHeader?: string;
  readonly signatureHeader?: string;
  readonly timestampHeader?: string;
  readonly maxClockSkewMs?: number;
  readonly now?: () => number;
}

export interface ProxyRateLimitIdentityResolverOptions {
  readonly fallbackIdentity?: string;
  readonly forwardedForHeader?: string;
  readonly forwardedForSelection?: 'first' | 'last';
}

/**
 * X-Forwarded-For chain의 첫 번째 또는 마지막 canonical IP를 사용한다.
 * 선택 기준은 배포별 trusted proxy 구성과 일치해야 한다.
 */
export function createProxyRateLimitIdentityResolver(
  options: ProxyRateLimitIdentityResolverOptions = {},
): RateLimitIdentityResolver {
  const header = normalizeHeaderName(options.forwardedForHeader ?? 'x-forwarded-for');
  const fallback = normalizeIdentity(options.fallbackIdentity ?? 'unknown-client');
  const selection = options.forwardedForSelection ?? 'last';

  return {
    async resolve(request) {
      const forwardedFor = request.headers.get(header)?.split(',');
      const candidate =
        (selection === 'first' ? forwardedFor?.at(0) : forwardedFor?.at(-1))?.trim();
      return candidate !== undefined && isIP(candidate) !== 0 ? candidate : fallback;
    },
  };
}

/**
 * 신뢰 경계가 주입한 client identity를 HMAC으로 검증한다. 단순 forwarded
 * header는 사용하지 않으며 서명은 timestamp, method, pathname에도 묶인다.
 */
export function createHmacRateLimitIdentityResolver(
  options: HmacRateLimitIdentityResolverOptions,
): RateLimitIdentityResolver {
  const secret = options.secret.trim();
  if (new TextEncoder().encode(secret).byteLength < MIN_SECRET_LENGTH) {
    throw new TypeError(
      `rate limit identity secret은 ${MIN_SECRET_LENGTH}바이트 이상이어야 합니다.`,
    );
  }
  const audience = normalizeIdentity(options.audience);

  const identityHeader = normalizeHeaderName(options.identityHeader ?? DEFAULT_HEADERS.identity);
  const signatureHeader = normalizeHeaderName(options.signatureHeader ?? DEFAULT_HEADERS.signature);
  const timestampHeader = normalizeHeaderName(options.timestampHeader ?? DEFAULT_HEADERS.timestamp);
  const maxClockSkewMs = assertPositiveInteger(
    options.maxClockSkewMs ?? DEFAULT_MAX_CLOCK_SKEW_MS,
    'maxClockSkewMs',
  );
  const now = options.now ?? Date.now;
  const key = crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { hash: 'SHA-256', name: 'HMAC' },
    false,
    ['verify'],
  );

  return {
    async resolve(request) {
      const identity = normalizeIdentity(request.headers.get(identityHeader));
      const timestamp = parseTimestamp(request.headers.get(timestampHeader));
      const checkedAt = now();
      if (!Number.isSafeInteger(checkedAt) || checkedAt < 0) {
        throw new Error('rate limit identity clock이 올바르지 않습니다.');
      }
      if (Math.abs(checkedAt - timestamp) > maxClockSkewMs) {
        throw new Error('rate limit client identity 서명이 만료되었습니다.');
      }

      const signature = decodeBase64Url(request.headers.get(signatureHeader));
      const verified = await crypto.subtle.verify(
        'HMAC',
        await key,
        signature,
        new TextEncoder().encode(
          createRateLimitIdentitySignaturePayload({
            audience,
            identity,
            method: request.method,
            timestamp,
            url: request.url,
          }),
        ),
      );
      if (!verified) {
        throw new Error('rate limit client identity 서명이 올바르지 않습니다.');
      }
      return identity;
    },
  };
}

/** 로컬 개발·테스트용이며 production에서는 생성할 수 없다. */
export function createDevelopmentRateLimitIdentityResolver(
  identity = 'local-development',
): RateLimitIdentityResolver {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('운영 환경에는 검증된 RateLimitIdentityResolver가 필요합니다.');
  }
  const normalized = normalizeIdentity(identity);
  return { resolve: async () => normalized };
}

/** trusted edge signer와 verifier가 공유하는 canonical payload 계약이다. */
export function createRateLimitIdentitySignaturePayload(input: {
  readonly audience: string;
  readonly identity: string;
  readonly method: string;
  readonly timestamp: number;
  readonly url: string;
}): string {
  const audience = normalizeIdentity(input.audience);
  const identity = normalizeIdentity(input.identity);
  const method = input.method.trim().toUpperCase();
  if (!/^[A-Z]+$/u.test(method)) {
    throw new TypeError('rate limit identity method가 올바르지 않습니다.');
  }
  const timestamp = parseTimestamp(String(input.timestamp));
  const parsedUrl = new URL(input.url);
  return `${audience}\n${timestamp}\n${method}\n${parsedUrl.origin}\n${parsedUrl.pathname}\n${identity}`;
}

function normalizeIdentity(value: string | null): string {
  const identity = value?.trim() ?? '';
  if (
    identity.length === 0 ||
    identity.length > MAX_IDENTITY_LENGTH ||
    /[\u0000-\u001f\u007f]/u.test(identity)
  ) {
    throw new Error('검증된 rate limit client identity가 필요합니다.');
  }
  return identity;
}

function normalizeHeaderName(value: string): string {
  const header = value.trim().toLowerCase();
  if (!/^[!#$%&'*+.^_`|~0-9a-z-]+$/u.test(header)) {
    throw new TypeError('rate limit identity header 이름이 올바르지 않습니다.');
  }
  return header;
}

function parseTimestamp(value: string | null): number {
  if (value === null || !/^\d{1,16}$/u.test(value)) {
    throw new Error('rate limit client identity timestamp가 올바르지 않습니다.');
  }
  const timestamp = Number(value);
  if (!Number.isSafeInteger(timestamp) || timestamp < 0) {
    throw new Error('rate limit client identity timestamp가 올바르지 않습니다.');
  }
  return timestamp;
}

function decodeBase64Url(value: string | null): ArrayBuffer {
  if (value === null || !/^[A-Za-z0-9_-]{43}$/u.test(value)) {
    throw new Error('rate limit client identity signature가 올바르지 않습니다.');
  }
  const base64 = value.replace(/-/gu, '+').replace(/_/gu, '/');
  const decoded = atob(`${base64}=`);
  const buffer = new ArrayBuffer(decoded.length);
  const bytes = new Uint8Array(buffer);
  for (let index = 0; index < decoded.length; index += 1) {
    bytes[index] = decoded.charCodeAt(index);
  }
  return buffer;
}

function assertPositiveInteger(value: number, name: string): number {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new TypeError(`${name}는 양의 정수여야 합니다.`);
  }
  return value;
}
