'use client';

import { useSyncExternalStore } from 'react';

import { modalStore } from './modal-store';
import type { ModalApi, ModalEntry } from './modal-store';

export function useModal(): ModalApi {
  return modalStore;
}

export function useModalEntries(): readonly ModalEntry[] {
  return useSyncExternalStore(
    modalStore.subscribe,
    modalStore.getSnapshot,
    modalStore.getServerSnapshot,
  );
}
