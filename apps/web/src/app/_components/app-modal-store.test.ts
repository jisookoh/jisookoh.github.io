import { modalStore } from '@repo/hooks';
import { describe, expect, it } from 'vitest';

import { subscribeAppModals } from './app-modal-store';

describe('app modal lifecycle', () => {
  it('settles confirmations and releases entries on final Provider unsubscription', async () => {
    const unsubscribe = subscribeAppModals(() => {});
    const result = modalStore.confirm({ title: 'Session expired' });
    unsubscribe();
    await Promise.resolve();
    expect(await result).toBe(false);
    expect(modalStore.getSnapshot()).toHaveLength(0);
  });

  it('preserves entries during Strict Mode resubscription', async () => {
    const unsubscribe = subscribeAppModals(() => {});
    modalStore.open({ title: 'Keep me' });
    unsubscribe();
    const resubscribe = subscribeAppModals(() => {});
    await Promise.resolve();
    expect(modalStore.getSnapshot()).toHaveLength(1);
    resubscribe();
    await Promise.resolve();
    expect(modalStore.getSnapshot()).toHaveLength(0);
  });
});
