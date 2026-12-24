'use client';

import { lazy, Suspense, useSyncExternalStore } from 'react';
import { modalStore } from '@repo/hooks';
import { subscribeAppModals } from './app-modal-store';

const AppModal = lazy(() => import('./app-modal').then((m) => ({ default: m.AppModal })));

export function AppModalProvider() {
  const modalEntries = useSyncExternalStore(
    subscribeAppModals,
    modalStore.getSnapshot,
    modalStore.getServerSnapshot,
  );
  if (!modalEntries.length) return null;
  const topModalId = modalEntries.at(-1)?.id;

  return (
    <Suspense fallback={null}>
      {modalEntries.map((entry) => (
        <AppModal key={entry.id} entry={entry} isTopModal={entry.id === topModalId} />
      ))}
    </Suspense>
  );
}
