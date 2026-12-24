import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  appToast,
  getServerToastGroups,
  getToastGroups,
  subscribeToastGroups,
} from './app-toast-store';

afterEach(async () => {
  appToast.remove();
  await Promise.resolve();
});

describe('toast resource lifecycle', () => {
  it('creates stores lazily and has an empty stable server snapshot', () => {
    expect(getToastGroups()).toHaveLength(0);
    expect(getServerToastGroups()).toBe(getServerToastGroups());
    expect(getServerToastGroups()).toHaveLength(0);
  });

  it('bounds a burst without accumulating a pending queue and updates existing IDs', () => {
    for (let index = 0; index < 100; index++) appToast.create({ id: `burst-${index}` });
    const store = getToastGroups()[0]!.toaster;
    expect(store.getCount()).toBe(5);
    expect(store.isVisible('burst-99')).toBe(true);
    expect(store.isVisible('burst-0')).toBe(false);
    appToast.create({ id: 'burst-99', title: 'updated' });
    expect(store.getCount()).toBe(5);
    appToast.remove();
    expect(store.getCount()).toBe(0);
  });

  it('releases idle groups after removal and gives recreated stores a new React key', async () => {
    const id = appToast.create({ position: '20px' });
    const key = getToastGroups()[0]!.id;
    appToast.remove(id);
    await Promise.resolve();
    expect(getToastGroups()).toHaveLength(0);
    appToast.create({ position: '20px' });
    expect(getToastGroups()[0]!.id).not.toBe(key);
  });

  it('bounds distinct position stores', () => {
    for (let index = 0; index < 100; index++) appToast.create({ position: `${index}px` });
    expect(getToastGroups()).toHaveLength(6);
  });

  it('cleans up on final unsubscription but preserves Strict Mode resubscription', async () => {
    const listener = vi.fn();
    const unsubscribe = subscribeToastGroups(listener);
    appToast.create({ title: 'Keep me' });
    unsubscribe();
    const resubscribe = subscribeToastGroups(listener);
    await Promise.resolve();
    expect(getToastGroups()).toHaveLength(1);
    resubscribe();
    await Promise.resolve();
    expect(getToastGroups()).toHaveLength(0);
  });
});
