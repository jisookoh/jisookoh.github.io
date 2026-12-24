'use client';

import { modalStore } from '@repo/hooks';

let subscribers = 0;

export function subscribeAppModals(listener: () => void) {
  subscribers += 1;
  const unsubscribe = modalStore.subscribe(listener);
  return () => {
    unsubscribe();
    subscribers -= 1;
    // Preserve Strict Mode resubscription; settle pending confirmations on final unmount.
    queueMicrotask(() => {
      if (subscribers !== 0) return;
      modalStore.closeAll();
      for (const entry of modalStore.getSnapshot()) modalStore.remove(entry.id);
    });
  };
}
