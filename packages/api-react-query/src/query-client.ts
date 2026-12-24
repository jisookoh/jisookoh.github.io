import { ApiError } from '@repo/api-core';
import {
  MutationCache,
  QueryCache,
  QueryClient,
  type Mutation,
  type MutationKey,
  type Query,
  type QueryKey,
} from '@tanstack/react-query';

export type ApiOperationKind = 'mutation' | 'query';

export interface ApiQueryMeta extends Record<string, unknown> {
  /** 전역 사용자 알림을 생략한다. 세션 만료 처리는 생략되지 않는다. */
  readonly silent?: boolean;
  /** validation 오류처럼 feature가 직접 inline으로 표시한다. */
  readonly errorPresentation?: 'inline' | 'silent' | 'toast';
  /** 세션 만료 시 로그인 이후 돌아올 검증 대상 내부 경로다. */
  readonly returnTo?: string;
}

declare module '@tanstack/react-query' {
  interface Register {
    queryMeta: ApiQueryMeta;
    mutationMeta: ApiQueryMeta;
  }
}

export interface AppQueryErrorContext {
  readonly error: unknown;
  readonly kind: ApiOperationKind;
  readonly meta: Readonly<Record<string, unknown>> | undefined;
  readonly queryKey?: QueryKey;
  readonly mutationKey?: MutationKey;
}

export interface SessionExpiredQueryContext {
  readonly error: ApiError;
  readonly returnTo?: string;
}

export interface CreateAppQueryClientOptions {
  readonly onError?: (context: AppQueryErrorContext) => void | Promise<void>;
  readonly onSessionExpired?: (context: SessionExpiredQueryContext) => void | Promise<void>;
  /** 최초 요청 뒤 retry 횟수. 기본값은 2회다. */
  readonly maxQueryRetries?: number;
  readonly staleTime?: number;
  readonly gcTime?: number;
}

function isSessionExpiredApiError(error: unknown): error is ApiError {
  return (
    error instanceof ApiError &&
    (error.code === 'SESSION_EXPIRED' || error.code === 'AUTH_REQUIRED')
  );
}

function assertMaxQueryRetries(value: number): number {
  if (!Number.isSafeInteger(value) || value < 0 || value > 5) {
    throw new Error('maxQueryRetries는 0 이상 5 이하의 정수여야 합니다.');
  }
  return value;
}

export function shouldRetryApiQuery(
  failureCount: number,
  error: unknown,
  maxQueryRetries = 2,
): boolean {
  const limit = assertMaxQueryRetries(maxQueryRetries);
  if (failureCount >= limit) {
    return false;
  }

  if (!(error instanceof ApiError)) {
    return false;
  }

  if (
    error.code === 'SESSION_EXPIRED' ||
    error.code === 'AUTH_REQUIRED' ||
    error.status === 401 ||
    error.status === 403
  ) {
    return false;
  }

  if (error.status === 0 || error.status === 408) {
    return error.retryable;
  }

  if (error.status >= 400 && error.status < 500) {
    return false;
  }

  return error.retryable && error.status >= 500;
}

function isSilent(meta: Readonly<Record<string, unknown>> | undefined): boolean {
  return (
    meta?.silent === true ||
    meta?.errorPresentation === 'silent' ||
    meta?.errorPresentation === 'inline'
  );
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === 'AbortError';
}

function reportError(options: CreateAppQueryClientOptions, context: AppQueryErrorContext): void {
  if (isSessionExpiredApiError(context.error)) {
    const returnTo = typeof context.meta?.returnTo === 'string' ? context.meta.returnTo : undefined;
    void Promise.resolve(
      options.onSessionExpired?.({
        error: context.error,
        ...(returnTo === undefined ? {} : { returnTo }),
      }),
    ).catch(() => undefined);
    return;
  }

  if (isAbortError(context.error)) {
    return;
  }

  if (!isSilent(context.meta)) {
    void Promise.resolve(options.onError?.(context)).catch(() => undefined);
  }
}

function queryContext(error: unknown, query: Query<unknown, unknown>): AppQueryErrorContext {
  return {
    error,
    kind: 'query',
    meta: query.meta,
    queryKey: query.queryKey,
  };
}

function mutationContext(
  error: unknown,
  mutation: Mutation<unknown, unknown, unknown, unknown>,
): AppQueryErrorContext {
  const mutationKey = mutation.options.mutationKey;
  return {
    error,
    kind: 'mutation',
    meta: mutation.meta,
    ...(mutationKey === undefined ? {} : { mutationKey }),
  };
}

export function createAppQueryClient(options: CreateAppQueryClientOptions = {}): QueryClient {
  const maxQueryRetries = assertMaxQueryRetries(options.maxQueryRetries ?? 2);

  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        reportError(options, queryContext(error, query));
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _onMutateResult, mutation) => {
        reportError(options, mutationContext(error, mutation));
      },
    }),
    defaultOptions: {
      queries: {
        gcTime: options.gcTime ?? 5 * 60_000,
        refetchOnMount: true,
        refetchOnReconnect: true,
        refetchOnWindowFocus: true,
        retry: (failureCount, error) => shouldRetryApiQuery(failureCount, error, maxQueryRetries),
        staleTime: options.staleTime ?? 30_000,
      },
      mutations: {
        retry: false,
      },
    },
  });
}
