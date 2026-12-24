import { describe, expect, it, vi } from 'vitest';

import { SessionExpiryController } from './session-expiry-controller';

describe('SessionExpiryController', () => {
  it('runs every listener once and shares one promise until reset', async () => {
    const firstListener = vi.fn();
    const secondListener = vi.fn();
    const controller = new SessionExpiryController(firstListener);
    controller.subscribe(secondListener);

    const first = controller.expire({ returnTo: '/accounts' });
    const second = controller.expire({ returnTo: '/ignored' });

    expect(first).toBe(second);
    await first;
    expect(firstListener).toHaveBeenCalledOnce();
    expect(secondListener).toHaveBeenCalledOnce();
    expect(firstListener).toHaveBeenCalledWith({ returnTo: '/accounts' });
    expect(controller.expired).toBe(true);

    controller.reset();
    await controller.expire();
    expect(firstListener).toHaveBeenCalledTimes(2);
    expect(controller.expired).toBe(true);
  });

  it('isolates listener failures so one redirect hook cannot reject every request', async () => {
    const workingListener = vi.fn();
    const controller = new SessionExpiryController(() => {
      throw new Error('listener failed');
    });
    controller.subscribe(workingListener);

    await expect(controller.expire()).resolves.toBeUndefined();
    expect(workingListener).toHaveBeenCalledOnce();
  });

  it('supports unsubscribe', async () => {
    const listener = vi.fn();
    const controller = new SessionExpiryController();
    const unsubscribe = controller.subscribe(listener);
    unsubscribe();

    await controller.expire();
    expect(listener).not.toHaveBeenCalled();
  });

  it('notifies a late subscriber with the retained first expiry context', async () => {
    const controller = new SessionExpiryController();
    await controller.expire({ returnTo: '/accounts' });
    const lateListener = vi.fn();

    controller.subscribe(lateListener);
    await Promise.resolve();
    await Promise.resolve();

    expect(lateListener).toHaveBeenCalledOnce();
    expect(lateListener).toHaveBeenCalledWith({ returnTo: '/accounts' });
  });

  it('aborts active direct requests on expiry and reset', async () => {
    const controller = new SessionExpiryController();
    const firstAbort = vi.fn();
    const secondAbort = vi.fn();
    controller.registerRequest(firstAbort);

    await controller.expire();

    expect(firstAbort).toHaveBeenCalledOnce();
    controller.reset();
    controller.registerRequest(secondAbort);
    controller.reset();
    expect(secondAbort).toHaveBeenCalledOnce();
  });

  it('ignores a stale expiry response after a new session generation starts', async () => {
    const listener = vi.fn();
    const controller = new SessionExpiryController(listener);
    const oldGeneration = controller.generation;

    controller.reset();
    await controller.expire({ returnTo: '/old-user' }, oldGeneration);

    expect(listener).not.toHaveBeenCalled();
    expect(controller.expired).toBe(false);
  });
});
