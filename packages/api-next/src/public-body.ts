const SENSITIVE_KEYS = new Set([
  'access-token',
  'accesstoken',
  'authorization',
  'cookie',
  'credential',
  'credentials',
  'id-token',
  'idtoken',
  'jwt',
  'password',
  'refresh-token',
  'refreshtoken',
  'set-cookie',
  'token',
]);
const DEFAULT_MAX_DEPTH = 12;
const DEFAULT_MAX_NODES = 10_000;

export interface BrowserSafeAuthBodyOptions {
  readonly maxDepth?: number;
  readonly maxNodes?: number;
}

function normalizedKey(key: string): string {
  return key.trim().toLowerCase().replaceAll('_', '-');
}

/**
 * 로그인 adapter가 실수로 token/credential을 응답 body에 포함하지 못하게 막는 마지막 방어선이다.
 */
export function assertBrowserSafeAuthBody(
  value: unknown,
  options: BrowserSafeAuthBodyOptions = {},
): void {
  const maxDepth = options.maxDepth ?? DEFAULT_MAX_DEPTH;
  const maxNodes = options.maxNodes ?? DEFAULT_MAX_NODES;
  if (!Number.isSafeInteger(maxDepth) || maxDepth < 0 || maxDepth > 100) {
    throw new Error('maxDepth는 0 이상 100 이하의 정수여야 합니다.');
  }
  if (!Number.isSafeInteger(maxNodes) || maxNodes <= 0 || maxNodes > 1_000_000) {
    throw new Error('maxNodes는 1 이상 1,000,000 이하의 정수여야 합니다.');
  }

  const seen = new WeakSet<object>();
  const stack: Array<{ readonly depth: number; readonly value: unknown }> = [{ depth: 0, value }];
  let nodes = 0;

  while (stack.length > 0) {
    const current = stack.pop();
    if (!current) {
      break;
    }

    nodes += 1;
    if (nodes > maxNodes || current.depth > maxDepth) {
      throw new Error('로그인 응답 body가 허용된 복잡도를 초과했습니다.');
    }

    if (!current.value || typeof current.value !== 'object') {
      continue;
    }

    if (seen.has(current.value)) {
      continue;
    }
    seen.add(current.value);

    if (Array.isArray(current.value)) {
      for (const item of current.value) {
        stack.push({ depth: current.depth + 1, value: item });
      }
      continue;
    }

    for (const [key, nested] of Object.entries(current.value)) {
      if (SENSITIVE_KEYS.has(normalizedKey(key))) {
        throw new Error(`로그인 응답 body에 민감한 필드가 포함되어 있습니다: ${key}`);
      }
      stack.push({ depth: current.depth + 1, value: nested });
    }
  }
}
