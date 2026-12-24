import { ApiError } from '../error';
import { assertSafeApiPath, isSafeRouteTemplate } from '../path';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export type AuthMode = 'required' | 'optional' | 'none';
export type RequestMode = 'none' | 'json' | 'multipart';
export type ResponseMode = 'json' | 'json-or-no-content' | 'no-content' | 'blob';

export interface RuntimeSchemaSuccess<T> {
  readonly success: true;
  readonly data: T;
}

export interface RuntimeSchemaFailure {
  readonly success: false;
  readonly error: unknown;
}

/** Structural subset implemented by Zod schemas without taking a Zod dependency. */
export interface RuntimeSchema<T> {
  safeParse(value: unknown): RuntimeSchemaSuccess<T> | RuntimeSchemaFailure;
}

export interface ApiEndpoint<TInput, TOutput> {
  readonly method: HttpMethod;
  /** Safe allowlist template used by the server registry. */
  readonly route: string;
  readonly path: (input: TInput) => string;
  readonly auth: AuthMode;
  readonly requestMode: RequestMode;
  readonly responseMode: ResponseMode;
  /** Allows the BFF to replay this request once after refresh. Defaults to GET only. */
  readonly retryAfterRefresh: boolean;
  /** Optional endpoint-specific browser and BFF upstream request timeout. */
  readonly timeoutMs?: number;
  readonly body?: (input: TInput) => unknown;
  readonly schema: RuntimeSchema<TOutput>;
  readonly parse: (value: unknown) => TOutput;
}

export interface ApiEndpointDefinition<TInput, TOutput> {
  readonly method: HttpMethod;
  readonly route: string;
  readonly path: (input: TInput) => string;
  readonly auth?: AuthMode;
  readonly requestMode?: RequestMode;
  readonly responseMode?: ResponseMode;
  readonly retryAfterRefresh?: boolean;
  readonly timeoutMs?: number;
  readonly body?: (input: TInput) => unknown;
  readonly schema: RuntimeSchema<TOutput>;
}

/**
 * Declares a complete transport contract. The returned path and response parser
 * retain runtime checks so callers cannot bypass them with a TypeScript cast.
 */
export function defineEndpoint<TInput, TOutput>(
  definition: ApiEndpointDefinition<TInput, TOutput>,
): ApiEndpoint<TInput, TOutput> {
  assertEndpointDefinition(definition);

  const requestMode = definition.requestMode ?? 'none';
  const responseMode = definition.responseMode ?? 'json';
  const auth = definition.auth ?? 'required';
  const retryAfterRefresh = definition.retryAfterRefresh ?? definition.method === 'GET';

  if (definition.method === 'GET' && requestMode !== 'none') {
    throw new TypeError('GET endpoints cannot declare a request body.');
  }

  if (requestMode === 'none' && definition.body !== undefined) {
    throw new TypeError('Endpoints without a request body cannot declare a body mapper.');
  }

  const endpoint: ApiEndpoint<TInput, TOutput> = {
    method: definition.method,
    route: definition.route,
    auth,
    requestMode,
    responseMode,
    retryAfterRefresh,
    schema: definition.schema,
    path: (input) => {
      const path = definition.path(input);
      assertSafeApiPath(path);
      return path;
    },
    parse: (value) => parseWithRuntimeSchema(definition.schema, value),
    ...(definition.timeoutMs === undefined ? {} : { timeoutMs: definition.timeoutMs }),
    ...(definition.body === undefined ? {} : { body: definition.body }),
  };

  return Object.freeze(endpoint);
}

export function parseWithRuntimeSchema<T>(schema: RuntimeSchema<T>, value: unknown): T {
  const result = schema.safeParse(value);

  if ('error' in result) {
    throw new ApiError({
      code: 'INVALID_RESPONSE',
      message: '서버 응답 형식이 올바르지 않습니다.',
      status: 502,
      retryable: false,
      cause: result.error,
    });
  }

  return result.data;
}

function assertEndpointDefinition<TInput, TOutput>(
  definition: ApiEndpointDefinition<TInput, TOutput>,
): void {
  if (!isHttpMethod(definition.method)) {
    throw new TypeError('Unsupported API endpoint method.');
  }

  if (!isSafeRouteTemplate(definition.route)) {
    throw new TypeError('API endpoint route must be a safe route template.');
  }

  if (typeof definition.path !== 'function') {
    throw new TypeError('API endpoint path must be a function.');
  }

  if (!isRuntimeSchema(definition.schema)) {
    throw new TypeError('API endpoint schema must implement safeParse().');
  }

  if (definition.auth !== undefined && !isAuthMode(definition.auth)) {
    throw new TypeError('Unsupported API endpoint auth mode.');
  }

  if (definition.requestMode !== undefined && !isRequestMode(definition.requestMode)) {
    throw new TypeError('Unsupported API endpoint request mode.');
  }

  if (definition.responseMode !== undefined && !isResponseMode(definition.responseMode)) {
    throw new TypeError('Unsupported API endpoint response mode.');
  }

  if (definition.body !== undefined && typeof definition.body !== 'function') {
    throw new TypeError('API endpoint body must be a function.');
  }

  if (
    definition.retryAfterRefresh !== undefined &&
    typeof definition.retryAfterRefresh !== 'boolean'
  ) {
    throw new TypeError('API endpoint retryAfterRefresh must be a boolean.');
  }

  if (
    definition.timeoutMs !== undefined &&
    (!Number.isInteger(definition.timeoutMs) ||
      definition.timeoutMs <= 0 ||
      definition.timeoutMs > 600_000)
  ) {
    throw new RangeError('API endpoint timeoutMs must be an integer from 1 to 600000.');
  }
}

function isRuntimeSchema<T>(value: unknown): value is RuntimeSchema<T> {
  return (
    typeof value === 'object' &&
    value !== null &&
    'safeParse' in value &&
    typeof value.safeParse === 'function'
  );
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
