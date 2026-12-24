import { SessionExpiryController } from '@repo/api-browser';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const hooks = vi.hoisted(() => ({
  effect: undefined as undefined | (() => void | (() => void)),
  queryClient: { cancelQueries: vi.fn(async () => {}), clear: vi.fn() },
}));

vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useEffect: (setup: () => void | (() => void)) => {
    hooks.effect = setup;
  },
}));
vi.mock('@tanstack/react-query', () => ({ useQueryClient: () => hooks.queryClient }));

import { SessionExpiryBridge } from './session-expiry-bridge';

function mount(onSessionExpired = vi.fn(async () => {})) {
  const controller = new SessionExpiryController();
  const redirect = vi.fn();
  SessionExpiryBridge({
    controller,
    loginPath: '/ko',
    getReturnTo: () => '/ko/accounts',
    onSessionExpired,
    redirect,
  });
  const unmount = hooks.effect?.();
  if (typeof unmount !== 'function') throw new Error('Missing subscription cleanup');
  return { controller, redirect, onSessionExpired, unmount };
}

beforeEach(() => {
  hooks.queryClient.cancelQueries.mockReset().mockResolvedValue(undefined);
  hooks.queryClient.clear.mockClear();
});

describe('session subscription lifecycle', () => {
  it('cancels, clears, notifies and redirects while mounted', async () => {
    const bridge = mount();
    await bridge.controller.expire();
    expect(hooks.queryClient.cancelQueries).toHaveBeenCalledOnce();
    expect(hooks.queryClient.clear).toHaveBeenCalledOnce();
    expect(bridge.onSessionExpired).toHaveBeenCalledOnce();
    expect(bridge.redirect).toHaveBeenCalledWith('/ko?returnTo=%2Fko%2Faccounts');
    bridge.unmount();
  });

  it('ignores a queued notification after unsubscription', async () => {
    const bridge = mount();
    const pending = bridge.controller.expire();
    bridge.unmount();
    await pending;
    expect(hooks.queryClient.cancelQueries).not.toHaveBeenCalled();
    expect(bridge.onSessionExpired).not.toHaveBeenCalled();
    expect(bridge.redirect).not.toHaveBeenCalled();
  });

  it('does not clear a cache or notify after unmount during cancellation', async () => {
    let finish: () => void = () => {};
    const cancellation = new Promise<void>((resolve) => {
      finish = resolve;
    });
    hooks.queryClient.cancelQueries.mockReturnValueOnce(cancellation);
    const bridge = mount();
    const pending = bridge.controller.expire();
    await Promise.resolve();
    bridge.unmount();
    finish();
    await pending;
    expect(hooks.queryClient.clear).not.toHaveBeenCalled();
    expect(bridge.onSessionExpired).not.toHaveBeenCalled();
    expect(bridge.redirect).not.toHaveBeenCalled();
  });

  it('does not redirect if unmounted while awaiting user acknowledgement', async () => {
    let finish: () => void = () => {};
    const acknowledgement = new Promise<void>((resolve) => {
      finish = resolve;
    });
    const bridge = mount(vi.fn(() => acknowledgement));
    const pending = bridge.controller.expire();
    await vi.waitFor(() => expect(bridge.onSessionExpired).toHaveBeenCalledOnce());
    bridge.unmount();
    finish();
    await pending;
    expect(bridge.redirect).not.toHaveBeenCalled();
  });
});
