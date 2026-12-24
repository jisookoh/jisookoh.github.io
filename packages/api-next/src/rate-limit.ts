const MAX_RETRY_AFTER_MS = 7 * 24 * 60 * 60 * 1_000;
const MAX_RATE_LIMIT_KEY_LENGTH = 256;

export type RateLimitScope = 'login' | 'session' | 'gateway';

export interface RateLimitContext {
  readonly scope: RateLimitScope;
  readonly method: string;
  /** Query string을 제외한 낮은 cardinality의 BFF resource다. */
  readonly resource: string;
  /**
   * HttpOnly cookie에서 읽은 불투명 session ID다. 단, guard가 vault를 조회하기
   * 전에는 인증된 identity로 간주하면 안 된다.
   */
  readonly sessionId?: string;
  /** 배포 adapter가 정규화한 client identity다. */
  readonly clientIdentity: string;
  /**
   * 플랫폼이 검증한 client identity를 읽어야 하는 production adapter를 위해
   * 요청을 제공한다. Forwarded header는 신뢰 가능한 proxy가 외부 값을
   * 제거하고 다시 쓴다는 배포 계약 없이 key로 사용하면 안 된다.
   */
  readonly request: Pick<Request, 'headers' | 'signal' | 'url'>;
}

export type RateLimitDecision =
  { readonly allowed: true } | { readonly allowed: false; readonly retryAfterMs: number };

/** Guard 오류는 handler에서 fail-closed 5xx로 처리된다. */
export interface RateLimitGuard {
  check(context: RateLimitContext): Promise<RateLimitDecision>;
}

export interface DevelopmentInMemoryRateLimitGuardOptions {
  readonly limit: number;
  readonly windowMs: number;
  readonly maxEntries: number;
  readonly key: (context: RateLimitContext) => string;
  readonly now?: () => number;
}

export type InMemoryRateLimitGuardOptions = DevelopmentInMemoryRateLimitGuardOptions;

export interface DevelopmentLayeredRateLimitGuardOptions {
  readonly clientLimit: number;
  readonly aggregateLimit: number;
  readonly windowMs: number;
  readonly maxClientEntries: number;
  readonly clientKey: (context: RateLimitContext) => string;
  readonly now?: () => number;
}

export type InMemoryLayeredRateLimitGuardOptions = DevelopmentLayeredRateLimitGuardOptions;

interface FixedWindowEntry {
  readonly count: number;
  readonly resetAt: number;
}

/**
 * 단일 process의 개발·테스트 전용 fixed-window guard다. 운영에서는 명시적으로
 * createInMemoryRateLimitGuard를 사용하도록 생성을 거부한다.
 */
export function createDevelopmentInMemoryRateLimitGuard(
  options: DevelopmentInMemoryRateLimitGuardOptions,
): RateLimitGuard {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('운영 환경에서는 운영용 RateLimitGuard가 필요합니다.');
  }

  return createInMemoryRateLimitGuard(options);
}

/** 단일 Next.js process에서 동작하는 bounded fixed-window guard다. */
export function createInMemoryRateLimitGuard(
  options: InMemoryRateLimitGuardOptions,
): RateLimitGuard {
  const limit = assertPositiveInteger(options.limit, 'limit');
  const windowMs = assertPositiveInteger(options.windowMs, 'windowMs');
  const maxEntries = assertPositiveInteger(options.maxEntries, 'maxEntries');
  if (windowMs > MAX_RETRY_AFTER_MS) {
    throw new TypeError('windowMs는 7일을 초과할 수 없습니다.');
  }

  const now = options.now ?? Date.now;
  const entries = new Map<string, FixedWindowEntry>();

  return {
    async check(context) {
      const checkedAt = now();
      if (!Number.isSafeInteger(checkedAt) || checkedAt < 0) {
        throw new Error('rate limit clock이 올바르지 않습니다.');
      }

      const key = normalizeKey(options.key(context));
      const current = entries.get(key);
      if (current !== undefined && current.resetAt > checkedAt) {
        if (current.count >= limit) {
          return { allowed: false, retryAfterMs: current.resetAt - checkedAt };
        }

        // Map insertion order를 최근 사용 순서로 유지해 bounded eviction을 안정화한다.
        entries.delete(key);
        entries.set(key, { count: current.count + 1, resetAt: current.resetAt });
        return { allowed: true };
      }

      if (current !== undefined) {
        entries.delete(key);
      }
      evictExpiredEntries(entries, checkedAt);
      while (entries.size >= maxEntries) {
        const oldestKey = entries.keys().next().value;
        if (typeof oldestKey !== 'string') {
          break;
        }
        entries.delete(oldestKey);
      }

      entries.set(key, { count: 1, resetAt: checkedAt + windowMs });
      return { allowed: true };
    },
  };
}

/** 운영 limiter와 동일한 순서를 재현하는 개발·테스트 전용 구현이다. */
export function createDevelopmentLayeredRateLimitGuard(
  options: DevelopmentLayeredRateLimitGuardOptions,
): RateLimitGuard {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('운영 환경에서는 운영용 RateLimitGuard가 필요합니다.');
  }

  return createInMemoryLayeredRateLimitGuard(options);
}

/** 단일 Next.js process에서 client와 aggregate 제한을 함께 적용한다. */
export function createInMemoryLayeredRateLimitGuard(
  options: InMemoryLayeredRateLimitGuardOptions,
): RateLimitGuard {
  const clientLimit = assertPositiveInteger(options.clientLimit, 'clientLimit');
  const aggregateLimit = assertPositiveInteger(options.aggregateLimit, 'aggregateLimit');
  const windowMs = validateWindowMs(options.windowMs);
  const maxClientEntries = assertPositiveInteger(options.maxClientEntries, 'maxClientEntries');
  if (aggregateLimit < clientLimit) {
    throw new TypeError('aggregateLimit은 clientLimit 이상이어야 합니다.');
  }

  const now = options.now ?? Date.now;
  const clients = new Map<string, FixedWindowEntry>();
  let aggregate: FixedWindowEntry | undefined;

  return {
    async check(context) {
      const checkedAt = now();
      if (!Number.isSafeInteger(checkedAt) || checkedAt < 0) {
        throw new Error('rate limit clock이 올바르지 않습니다.');
      }

      if (aggregate !== undefined && aggregate.resetAt > checkedAt) {
        if (aggregate.count >= aggregateLimit) {
          return { allowed: false, retryAfterMs: aggregate.resetAt - checkedAt };
        }
      } else {
        aggregate = undefined;
      }

      const key = normalizeKey(options.clientKey(context));
      const current = clients.get(key);
      if (current !== undefined && current.resetAt > checkedAt && current.count >= clientLimit) {
        return { allowed: false, retryAfterMs: current.resetAt - checkedAt };
      }

      evictExpiredEntries(clients, checkedAt);
      while (current === undefined && clients.size >= maxClientEntries) {
        const oldestKey = clients.keys().next().value;
        if (typeof oldestKey !== 'string') break;
        clients.delete(oldestKey);
      }
      clients.delete(key);
      clients.set(key, {
        count: current !== undefined && current.resetAt > checkedAt ? current.count + 1 : 1,
        resetAt:
          current !== undefined && current.resetAt > checkedAt
            ? current.resetAt
            : checkedAt + windowMs,
      });
      aggregate = {
        count: (aggregate?.count ?? 0) + 1,
        resetAt: aggregate?.resetAt ?? checkedAt + windowMs,
      };
      return { allowed: true };
    },
  };
}

export function assertRateLimitDecision(decision: RateLimitDecision): RateLimitDecision {
  if (decision.allowed) {
    return decision;
  }

  if (
    !Number.isSafeInteger(decision.retryAfterMs) ||
    decision.retryAfterMs < 0 ||
    decision.retryAfterMs > MAX_RETRY_AFTER_MS
  ) {
    throw new TypeError('retryAfterMs는 0에서 7일 사이의 정수여야 합니다.');
  }

  return decision;
}

function evictExpiredEntries(entries: Map<string, FixedWindowEntry>, now: number): void {
  for (const [key, entry] of entries) {
    if (entry.resetAt <= now) {
      entries.delete(key);
    }
  }
}

function normalizeKey(value: string): string {
  const key = value.trim();
  if (key.length === 0 || key.length > MAX_RATE_LIMIT_KEY_LENGTH) {
    throw new TypeError(
      `rate limit key는 1자 이상 ${MAX_RATE_LIMIT_KEY_LENGTH}자 이하여야 합니다.`,
    );
  }
  return key;
}

function validateWindowMs(value: number): number {
  const windowMs = assertPositiveInteger(value, 'windowMs');
  if (windowMs > MAX_RETRY_AFTER_MS) {
    throw new TypeError('windowMs는 7일을 초과할 수 없습니다.');
  }
  return windowMs;
}

function assertPositiveInteger(value: number, name: string): number {
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new TypeError(`${name}는 양의 정수여야 합니다.`);
  }
  return value;
}
