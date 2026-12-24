import {
  isSafeApiPath,
  isSafeRouteTemplate,
  matchesRouteTemplate,
  type AuthMode,
  type HttpMethod,
  type RequestMode,
  type ResponseMode,
  type RuntimeSchema,
} from '@repo/api-core';

export interface GatewayRouteDefinition {
  readonly method: HttpMethod;
  readonly route: string;
  readonly auth: AuthMode;
  readonly requestMode?: RequestMode;
  /** Allows replay after a successful token refresh. Defaults to GET only. */
  readonly retryAfterRefresh?: boolean;
  /** Optional endpoint-specific upstream request timeout. */
  readonly timeoutMs?: number;
}

export interface GatewayEndpointRegistration<TOutput = unknown> extends GatewayRouteDefinition {
  readonly responseMode?: ResponseMode;
  readonly schema?: RuntimeSchema<TOutput>;
}

export interface RegisteredGatewayRoute extends GatewayRouteDefinition {
  readonly requestMode: RequestMode;
  readonly responseMode: ResponseMode;
  readonly schema: RuntimeSchema<unknown>;
  readonly retryAfterRefresh: boolean;
}

export interface GatewayRouteRegistry {
  resolve(method: string, path: string): RegisteredGatewayRoute | null;
}

/** Immutable method/path allowlist derived from the same endpoint declarations used by clients. */
export class EndpointRouteRegistry implements GatewayRouteRegistry {
  readonly #routes: readonly RegisteredGatewayRoute[];

  constructor(routes: readonly GatewayEndpointRegistration[] = []) {
    const registeredRoutes = routes.map((route) => {
      if (
        !isHttpMethod(route.method) ||
        !isSafeRouteTemplate(route.route) ||
        !isAuthMode(route.auth)
      ) {
        throw new TypeError('Gateway route 정의가 올바르지 않습니다.');
      }
      const requestMode = route.requestMode ?? 'none';
      const responseMode = route.responseMode ?? 'json';
      if (!isRequestMode(requestMode)) {
        throw new TypeError('Gateway requestMode가 올바르지 않습니다.');
      }
      if (!isResponseMode(responseMode)) {
        throw new TypeError('Gateway responseMode가 올바르지 않습니다.');
      }
      if (route.method === 'GET' && requestMode !== 'none') {
        throw new TypeError('GET Gateway route는 request body를 허용할 수 없습니다.');
      }
      if (
        route.timeoutMs !== undefined &&
        (!Number.isInteger(route.timeoutMs) || route.timeoutMs <= 0 || route.timeoutMs > 600_000)
      ) {
        throw new RangeError('Gateway route timeoutMs는 1~600000 사이의 정수여야 합니다.');
      }
      return Object.freeze({
        method: route.method,
        route: route.route,
        auth: route.auth,
        requestMode,
        responseMode,
        schema: route.schema ?? unknownSchema,
        retryAfterRefresh: route.retryAfterRefresh ?? route.method === 'GET',
        ...(route.timeoutMs === undefined ? {} : { timeoutMs: route.timeoutMs }),
      });
    });

    assertNoOverlappingRoutes(registeredRoutes);
    this.#routes = registeredRoutes;
  }

  static fromEndpoints(endpoints: readonly GatewayEndpointRegistration[]): EndpointRouteRegistry {
    return new EndpointRouteRegistry(endpoints);
  }

  resolve(method: string, path: string): RegisteredGatewayRoute | null {
    if (!isHttpMethod(method) || !isSafeApiPath(path)) {
      return null;
    }

    return (
      this.#routes.find(
        (route) => route.method === method && matchesRouteTemplate(route.route, path),
      ) ?? null
    );
  }
}

function isHttpMethod(value: unknown): value is HttpMethod {
  return (
    value === 'GET' ||
    value === 'POST' ||
    value === 'PUT' ||
    value === 'PATCH' ||
    value === 'DELETE'
  );
}

function isAuthMode(value: unknown): value is AuthMode {
  return value === 'required' || value === 'optional' || value === 'none';
}

function isRequestMode(value: unknown): value is RequestMode {
  return value === 'none' || value === 'json' || value === 'multipart';
}

function isResponseMode(value: unknown): value is ResponseMode {
  return (
    value === 'json' || value === 'json-or-no-content' || value === 'no-content' || value === 'blob'
  );
}

const unknownSchema: RuntimeSchema<unknown> = {
  safeParse: (data) => ({ success: true, data }),
};

interface RoutePattern {
  readonly prefix: readonly RouteSegment[];
  readonly wildcard: boolean;
}

type RouteSegment =
  { readonly kind: 'literal'; readonly value: string } | { readonly kind: 'parameter' };

function assertNoOverlappingRoutes(routes: readonly RegisteredGatewayRoute[]): void {
  const sorted = [...routes].sort((left, right) =>
    compareRouteKeys(routeKey(left), routeKey(right)),
  );

  for (let leftIndex = 0; leftIndex < sorted.length; leftIndex += 1) {
    const left = sorted[leftIndex];
    if (left === undefined) {
      continue;
    }

    for (let rightIndex = leftIndex + 1; rightIndex < sorted.length; rightIndex += 1) {
      const right = sorted[rightIndex];
      if (right === undefined || right.method !== left.method) {
        continue;
      }

      if (routeTemplatesOverlap(left.route, right.route)) {
        throw new TypeError(
          `Gateway route가 서로 겹칩니다: ${routeKey(left)} <-> ${routeKey(right)}`,
        );
      }
    }
  }
}

function compareRouteKeys(left: string, right: string): number {
  if (left < right) {
    return -1;
  }
  return left > right ? 1 : 0;
}

function routeKey(route: Pick<RegisteredGatewayRoute, 'method' | 'route'>): string {
  return `${route.method}:${route.route}`;
}

/** Returns true when at least one safe pathname can match both templates. */
function routeTemplatesOverlap(leftTemplate: string, rightTemplate: string): boolean {
  if (!isSafeRouteTemplate(leftTemplate) || !isSafeRouteTemplate(rightTemplate)) {
    return false;
  }

  const left = parseRoutePattern(leftTemplate);
  const right = parseRoutePattern(rightTemplate);
  const leftMinimumLength = left.prefix.length + (left.wildcard ? 1 : 0);
  const rightMinimumLength = right.prefix.length + (right.wildcard ? 1 : 0);
  const minimumSharedLength = Math.max(leftMinimumLength, rightMinimumLength);
  const maximumSharedLength = Math.min(
    left.wildcard ? Number.POSITIVE_INFINITY : left.prefix.length,
    right.wildcard ? Number.POSITIVE_INFINITY : right.prefix.length,
  );

  if (minimumSharedLength > maximumSharedLength) {
    return false;
  }

  const sharedPrefixLength = Math.min(left.prefix.length, right.prefix.length);
  for (let index = 0; index < sharedPrefixLength; index += 1) {
    const leftSegment = left.prefix[index];
    const rightSegment = right.prefix[index];

    if (
      leftSegment?.kind === 'literal' &&
      rightSegment?.kind === 'literal' &&
      leftSegment.value !== rightSegment.value
    ) {
      return false;
    }
  }

  return true;
}

function parseRoutePattern(template: string): RoutePattern {
  const segments = template === '/' ? [] : template.slice(1).split('/').map(decodeURIComponent);
  const wildcard = segments.at(-1) === '*';
  const prefixSegments = wildcard ? segments.slice(0, -1) : segments;

  return {
    wildcard,
    prefix: prefixSegments.map((segment) =>
      segment.startsWith(':')
        ? { kind: 'parameter' as const }
        : { kind: 'literal' as const, value: segment },
    ),
  };
}
