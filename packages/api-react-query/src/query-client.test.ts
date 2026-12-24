import { createBrowserApiClient, SessionExpiryController } from '@repo/api-browser';
import { ApiError, defineEndpoint } from '@repo/api-core';
import { describe, expect, it, vi } from 'vitest';

import { createAppQueryClient, shouldRetryApiQuery } from './query-client';

const sessionProbeEndpoint = defineEndpoint<void, void>({
  method: 'GET',
  route: '/session-probe',
  path: () => '/session-probe',
  schema: {
    safeParse: () => ({ success: true, data: undefined }),
  },
});

describe('shouldRetryApiQuery', () => {
  it('network, timeout, retryable 5xx만 제한적으로 재시도한다', () => {
    expect(shouldRetryApiQuery(0, new ApiError({ code: 'NETWORK_ERROR', status: 0 }), 2)).toBe(
      true,
    );
    expect(shouldRetryApiQuery(1, new ApiError({ code: 'TIMEOUT', status: 408 }), 2)).toBe(true);
    expect(shouldRetryApiQuery(0, new ApiError({ code: 'UPSTREAM', status: 503 }), 2)).toBe(true);
    expect(shouldRetryApiQuery(2, new ApiError({ code: 'UPSTREAM', status: 503 }), 2)).toBe(false);
  });

  it('인증 오류와 모든 4xx를 재시도하지 않는다', () => {
    expect(shouldRetryApiQuery(0, new ApiError({ code: 'SESSION_EXPIRED', status: 401 }), 2)).toBe(
      false,
    );
    expect(shouldRetryApiQuery(0, new ApiError({ code: 'FORBIDDEN', status: 403 }), 2)).toBe(false);
    expect(
      shouldRetryApiQuery(
        0,
        new ApiError({ code: 'RATE_LIMITED', retryable: true, status: 429 }),
        2,
      ),
    ).toBe(false);
  });
});

describe('createAppQueryClient', () => {
  it('mutation 자동 retry를 끈다', () => {
    const client = createAppQueryClient();
    expect(client.getDefaultOptions().mutations?.retry).toBe(false);
  });

  it('세션 만료로 취소된 나머지 요청을 일반 API 오류로 알리지 않는다', async () => {
    const onError = vi.fn();
    const queryClient = createAppQueryClient({ onError });

    await expect(
      queryClient.fetchQuery({
        queryKey: ['session-expiry-abort'],
        queryFn: () => Promise.reject(new DOMException('Session changed.', 'AbortError')),
      }),
    ).rejects.toMatchObject({ name: 'AbortError' });

    expect(onError).not.toHaveBeenCalled();
  });

  it('새 로그인 후 도착한 이전 generation의 401은 React Query가 세션을 만료시키지 않는다', async () => {
    let resolveResponse: ((response: Response) => void) | undefined;
    const response = new Promise<Response>((resolve) => {
      resolveResponse = resolve;
    });
    const expiryListener = vi.fn();
    const controller = new SessionExpiryController(expiryListener);
    const browserClient = createBrowserApiClient({
      baseUrl: '/api/gateway',
      fetch: () => response,
      sessionExpiryController: controller,
    });
    const queryClient = createAppQueryClient({
      onSessionExpired: (context) => controller.expire(context),
    });
    const query = queryClient.fetchQuery({
      queryKey: ['session-generation-regression'],
      queryFn: () => browserClient.request(sessionProbeEndpoint, undefined),
    });

    controller.reset();
    resolveResponse?.(
      Response.json(
        {
          error: {
            code: 'SESSION_EXPIRED',
            message: '세션이 만료되었습니다.',
            status: 401,
            retryable: false,
          },
        },
        { status: 401 },
      ),
    );

    await expect(query).rejects.toMatchObject({ code: 'SESSION_EXPIRED' });
    expect(controller.expired).toBe(false);
    expect(expiryListener).not.toHaveBeenCalled();
  });
});
