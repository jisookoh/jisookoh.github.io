import { afterEach, describe, expect, it, vi } from 'vitest';

import { ApiError, defineEndpoint } from '@repo/api-core';

import type { BrowserFetch, BrowserRequestHeaders } from './browser-api-client';
import { createBrowserApiClient } from './browser-api-client';
import { SessionExpiryController } from '../session-expiry';

const accountSchema = {
  safeParse(value: unknown) {
    if (
      typeof value === 'object' &&
      value !== null &&
      'id' in value &&
      typeof value.id === 'string'
    ) {
      return { success: true, data: { id: value.id } } as const;
    }

    return { success: false, error: new TypeError('invalid account') } as const;
  },
};

const getAccount = defineEndpoint<{ readonly id: string }, { readonly id: string }>({
  method: 'GET',
  route: '/accounts/:accountId',
  path: ({ id }) => `/accounts/${encodeURIComponent(id)}`,
  schema: accountSchema,
});

afterEach(() => {
  vi.useRealTimers();
});

describe('createBrowserApiClient', () => {
  it('calls only the configured same-origin BFF and returns parsed domain data', async () => {
    const fetchImplementation = vi
      .fn<BrowserFetch>()
      .mockResolvedValue(Response.json({ id: 'account-1' }));
    const client = createBrowserApiClient({
      baseUrl: '/api/gateway',
      fetch: fetchImplementation,
    });

    await expect(client.request(getAccount, { id: 'account-1' })).resolves.toEqual({
      id: 'account-1',
    });
    expect(fetchImplementation).toHaveBeenCalledOnce();

    const [url, request] = fetchImplementation.mock.calls[0] ?? [];
    expect(url).toBe('/api/gateway/accounts/account-1');
    expect(request).toMatchObject({
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    });
    expect(new Headers(request?.headers).has('Authorization')).toBe(false);
  });

  it.each(['https://api.example.com', '//api.example.com'])(
    'rejects non-relative base URL %s',
    (baseUrl) => {
      expect(() => createBrowserApiClient({ baseUrl, fetch: vi.fn<BrowserFetch>() })).toThrow(
        TypeError,
      );
    },
  );

  it('rejects sensitive and unknown headers at runtime without forwarding their values', async () => {
    const fetchImplementation = vi.fn<BrowserFetch>();
    const client = createBrowserApiClient({ baseUrl: '/api/gateway', fetch: fetchImplementation });
    const unsafeHeaders = {
      Authorization: 'Bearer must-never-be-forwarded',
    } as unknown as BrowserRequestHeaders;

    await expect(
      client.request(getAccount, { id: 'account-1' }, { headers: unsafeHeaders }),
    ).rejects.toMatchObject({ code: 'SENSITIVE_HEADER', status: 400 });
    expect(fetchImplementation).not.toHaveBeenCalled();

    await expect(
      client.request(
        getAccount,
        { id: 'account-1' },
        {
          headers: { custom: 'value' } as unknown as BrowserRequestHeaders,
        },
      ),
    ).rejects.toMatchObject({ code: 'UNSUPPORTED_HEADER', status: 400 });
  });

  it('serializes JSON bodies while keeping credentials same-origin', async () => {
    const updateAccount = defineEndpoint<
      { readonly id: string; readonly label: string },
      { readonly id: string }
    >({
      method: 'PATCH',
      route: '/accounts/:accountId',
      path: ({ id }) => `/accounts/${encodeURIComponent(id)}`,
      requestMode: 'json',
      body: ({ label }) => ({ label }),
      schema: accountSchema,
    });
    const fetchImplementation = vi
      .fn<BrowserFetch>()
      .mockResolvedValue(Response.json({ id: 'account-1' }));
    const client = createBrowserApiClient({ baseUrl: '/api/gateway', fetch: fetchImplementation });

    await client.request(updateAccount, { id: 'account-1', label: '주 계정' });

    const request = fetchImplementation.mock.calls[0]?.[1];
    expect(request?.body).toBe(JSON.stringify({ label: '주 계정' }));
    expect(new Headers(request?.headers).get('content-type')).toBe('application/json');
    expect(request?.credentials).toBe('same-origin');
  });

  it('sends FormData without overriding its generated content type', async () => {
    const upload = defineEndpoint<FormData, undefined>({
      method: 'POST',
      route: '/files',
      path: () => '/files',
      requestMode: 'multipart',
      responseMode: 'no-content',
      schema: {
        safeParse: (value) =>
          value === undefined
            ? ({ success: true, data: undefined } as const)
            : ({ success: false, error: new TypeError('expected undefined') } as const),
      },
    });
    const fetchImplementation = vi
      .fn<BrowserFetch>()
      .mockResolvedValue(new Response(null, { status: 204 }));
    const client = createBrowserApiClient({ baseUrl: '/api/gateway', fetch: fetchImplementation });
    const formData = new FormData();
    formData.set('file', new Blob(['report']), 'report.txt');

    await expect(client.request(upload, formData)).resolves.toBeUndefined();

    const request = fetchImplementation.mock.calls[0]?.[1];
    expect(request?.body).toBe(formData);
    expect(new Headers(request?.headers).has('content-type')).toBe(false);
  });

  it('parses ApiError and deduplicates concurrent session-expired handling', async () => {
    const onSessionExpired = vi.fn();
    const fetchImplementation = vi.fn<BrowserFetch>().mockImplementation(async () =>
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
    const client = createBrowserApiClient({
      baseUrl: '/api/gateway',
      fetch: fetchImplementation,
      onSessionExpired,
      getReturnTo: () => '/accounts?page=2',
    });

    const results = await Promise.allSettled([
      client.request(getAccount, { id: '1' }),
      client.request(getAccount, { id: '2' }),
    ]);

    expect(results.every((result) => result.status === 'rejected')).toBe(true);
    expect(onSessionExpired).toHaveBeenCalledOnce();
    expect(onSessionExpired).toHaveBeenCalledWith(
      expect.objectContaining({ returnTo: '/accounts?page=2' }),
    );
  });

  it('turns a deadline abort into a retryable TIMEOUT error', async () => {
    vi.useFakeTimers();
    const fetchImplementation: BrowserFetch = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(init.signal?.reason), { once: true });
      });
    const client = createBrowserApiClient({
      baseUrl: '/api/gateway',
      fetch: fetchImplementation,
      defaultTimeoutMs: 10,
    });
    const request = client.request(getAccount, { id: 'account-1' });
    const expectation = expect(request).rejects.toEqual(
      expect.objectContaining<Partial<ApiError>>({ code: 'TIMEOUT', status: 408, retryable: true }),
    );

    await vi.advanceTimersByTimeAsync(10);
    await expectation;
  });

  it('uses an endpoint-specific timeout before the client default', async () => {
    vi.useFakeTimers();
    const slowEndpoint = defineEndpoint<void, { readonly id: string }>({
      method: 'POST',
      route: '/slow-operation',
      path: () => '/slow-operation',
      timeoutMs: 50,
      schema: accountSchema,
    });
    const fetchImplementation: BrowserFetch = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(init.signal?.reason), { once: true });
      });
    const client = createBrowserApiClient({
      baseUrl: '/api/gateway',
      fetch: fetchImplementation,
      defaultTimeoutMs: 10,
    });
    const request = client.request(slowEndpoint, undefined);
    const expectation = expect(request).rejects.toMatchObject({ code: 'TIMEOUT', status: 408 });

    await vi.advanceTimersByTimeAsync(10);
    expect(vi.getTimerCount()).toBe(1);
    await vi.advanceTimersByTimeAsync(40);
    await expectation;
  });

  it('preserves caller cancellation instead of reporting a network failure', async () => {
    const abortController = new AbortController();
    const fetchImplementation: BrowserFetch = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(init.signal?.reason), { once: true });
      });
    const client = createBrowserApiClient({ baseUrl: '/api/gateway', fetch: fetchImplementation });
    const request = client.request(
      getAccount,
      { id: 'account-1' },
      { signal: abortController.signal },
    );
    const abortReason = new DOMException('cancelled', 'AbortError');

    abortController.abort(abortReason);

    await expect(request).rejects.toBe(abortReason);
  });

  it('cancels direct requests when the shared authentication session resets', async () => {
    const controller = new SessionExpiryController();
    const fetchImplementation: BrowserFetch = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(init.signal?.reason), { once: true });
      });
    const client = createBrowserApiClient({
      baseUrl: '/api/gateway',
      fetch: fetchImplementation,
      sessionExpiryController: controller,
    });
    const request = client.request(getAccount, { id: 'account-1' });

    controller.reset();

    await expect(request).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('does not notify expiry from a response that belongs to an older login generation', async () => {
    let resolveResponse: ((response: Response) => void) | undefined;
    const response = new Promise<Response>((resolve) => {
      resolveResponse = resolve;
    });
    const listener = vi.fn();
    const controller = new SessionExpiryController(listener);
    const client = createBrowserApiClient({
      baseUrl: '/api/gateway',
      fetch: () => response,
      sessionExpiryController: controller,
    });
    const request = client.request(getAccount, { id: 'account-1' });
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

    const error = await request.catch((reason: unknown) => reason);

    expect(error).toMatchObject({ code: 'SESSION_EXPIRED' });
    expect(listener).not.toHaveBeenCalled();

    if (!(error instanceof ApiError)) {
      throw new TypeError('Expected a normalized ApiError.');
    }

    // React Query forwards the same transport error through its global error
    // callback. The controller must still resolve the original generation.
    await controller.expire({ error });
    expect(controller.expired).toBe(false);
    expect(listener).not.toHaveBeenCalled();
  });

  it('preserves Retry-After and trace metadata on normalized errors', async () => {
    const client = createBrowserApiClient({
      baseUrl: '/api/gateway',
      fetch: async () =>
        Response.json(
          {
            error: {
              code: 'RATE_LIMITED',
              message: '요청이 너무 많습니다.',
              status: 429,
              retryable: true,
            },
          },
          {
            status: 429,
            headers: { 'retry-after': '3', 'x-trace-id': 'trace-rate-limit' },
          },
        ),
    });

    await expect(client.request(getAccount, { id: 'account-1' })).rejects.toMatchObject({
      code: 'RATE_LIMITED',
      retryAfterMs: 3_000,
      traceId: 'trace-rate-limit',
    });
  });
});
