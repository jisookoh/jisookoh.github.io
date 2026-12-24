import type { NextResponse } from 'next/server';

const COOKIE_NAME_PATTERN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
const COOKIE_CHUNK_VALUE_CHARS = 3_400;
const MAX_COOKIE_CHUNKS = 4;

export interface SessionCookieConfig {
  /** 앱마다 고유한 host-only cookie 이름을 사용한다. */
  readonly name: string;
  readonly maxAgeSeconds: number;
  readonly secure: boolean;
  readonly sameSite?: 'lax' | 'strict';
}

export interface ResolvedSessionCookieConfig {
  readonly name: string;
  readonly maxAgeSeconds: number;
  readonly secure: boolean;
  readonly sameSite: 'lax' | 'strict';
  readonly httpOnly: true;
  readonly path: '/';
}

export function resolveSessionCookieConfig(
  config: SessionCookieConfig,
): ResolvedSessionCookieConfig {
  if (!COOKIE_NAME_PATTERN.test(config.name)) {
    throw new Error('세션 쿠키 이름이 올바르지 않습니다.');
  }

  if (!Number.isSafeInteger(config.maxAgeSeconds) || config.maxAgeSeconds <= 0) {
    throw new Error('세션 쿠키 maxAgeSeconds는 양의 정수여야 합니다.');
  }

  if (config.name.startsWith('__Host-') && !config.secure) {
    throw new Error('__Host- 세션 쿠키는 Secure 설정이 필요합니다.');
  }

  return {
    name: config.name,
    maxAgeSeconds: config.maxAgeSeconds,
    secure: config.secure,
    sameSite: config.sameSite ?? 'lax',
    httpOnly: true,
    path: '/',
  };
}

export function setSessionCookie(
  response: NextResponse,
  sessionId: string,
  config: ResolvedSessionCookieConfig,
  maxAgeSeconds = config.maxAgeSeconds,
): void {
  if (!sessionId || /[\u0000-\u001f\u007f;,\s]/u.test(sessionId)) {
    throw new Error('세션 식별자가 올바르지 않습니다.');
  }

  if (!Number.isSafeInteger(maxAgeSeconds) || maxAgeSeconds <= 0) {
    throw new Error('세션 쿠키 maxAgeSeconds는 양의 정수여야 합니다.');
  }

  const chunks = splitCookieValue(sessionId);
  chunks.forEach((chunk, index) => {
    response.cookies.set(cookieChunkName(config.name, index), chunk, {
      httpOnly: config.httpOnly,
      maxAge: maxAgeSeconds,
      path: config.path,
      sameSite: config.sameSite,
      secure: config.secure,
    });
  });
  for (let index = chunks.length; index < MAX_COOKIE_CHUNKS; index += 1) {
    expireCookie(response, cookieChunkName(config.name, index), config);
  }
}

export function readSessionCookie(
  cookies: { get(name: string): { readonly value: string } | undefined },
  config: Pick<ResolvedSessionCookieConfig, 'name'>,
): string | undefined {
  const first = cookies.get(config.name)?.value;
  if (!first) {
    return undefined;
  }

  const marker = /^c([1-4]):(.*)$/u.exec(first);
  if (marker === null) {
    return first;
  }
  const count = Number(marker[1]);
  const firstChunk = marker[2];
  if (
    !Number.isSafeInteger(count) ||
    count < 1 ||
    count > MAX_COOKIE_CHUNKS ||
    firstChunk === undefined
  ) {
    return undefined;
  }

  let value = firstChunk;
  for (let index = 1; index < count; index += 1) {
    const chunk = cookies.get(cookieChunkName(config.name, index))?.value;
    if (!chunk) {
      return undefined;
    }
    value += chunk;
  }
  return value;
}

export function clearSessionCookie(
  response: NextResponse,
  config: ResolvedSessionCookieConfig,
): void {
  for (let index = 0; index < MAX_COOKIE_CHUNKS; index += 1) {
    expireCookie(response, cookieChunkName(config.name, index), config);
  }
}

function splitCookieValue(value: string): readonly string[] {
  const rawChunks: string[] = [];
  for (let offset = 0; offset < value.length; offset += COOKIE_CHUNK_VALUE_CHARS) {
    rawChunks.push(value.slice(offset, offset + COOKIE_CHUNK_VALUE_CHARS));
  }
  if (rawChunks.length === 0 || rawChunks.length > MAX_COOKIE_CHUNKS) {
    throw new Error('암호화된 세션이 허용된 쿠키 크기를 초과했습니다.');
  }
  return rawChunks.map((chunk, index) => (index === 0 ? `c${rawChunks.length}:${chunk}` : chunk));
}

function cookieChunkName(name: string, index: number): string {
  return index === 0 ? name : `${name}.${index}`;
}

function expireCookie(
  response: NextResponse,
  name: string,
  config: ResolvedSessionCookieConfig,
): void {
  response.cookies.set(name, '', {
    expires: new Date(0),
    httpOnly: config.httpOnly,
    maxAge: 0,
    path: config.path,
    sameSite: config.sameSite,
    secure: config.secure,
  });
}
