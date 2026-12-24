import type { ReactNode } from 'react';

import { getModalLabels } from './modal-labels';

export type ModalId = string;
export type ModalActionIntent = 'danger' | 'primary' | 'secondary';
export type ModalActionResult = void | PromiseLike<unknown>;

export interface ModalUpdateOptions {
  actions?: readonly ModalAction[];
  closeOnEscape?: boolean;
  closeOnInteractOutside?: boolean;
  content?: ReactNode;
  description?: ReactNode;
  title?: ReactNode;
}

export interface ModalActionContext {
  clear: () => void;
  close: () => void;
  id: ModalId;
  update: (updates: ModalUpdateOptions) => void;
}

export interface ModalAction {
  /** Locale-aware renderers may translate generated defaults without global mutation. */
  defaultLabel?: 'cancel' | 'confirm';
  closeOnClick?: boolean;
  disabled?: boolean;
  id?: string;
  intent?: ModalActionIntent;
  isLoading?: boolean;
  label: ReactNode;
  onClick?: (context: ModalActionContext) => ModalActionResult;
}

export interface ModalOpenOptions extends ModalUpdateOptions {
  id?: ModalId;
  onClose?: () => void;
  size?: 'sm' | 'md' | 'lg';
  title: ReactNode;
}

export interface ModalConfirmOptions extends Omit<ModalOpenOptions, 'actions' | 'onClose'> {
  cancelLabel?: ReactNode;
  confirmLabel?: ReactNode;
  isLoading?: boolean;
  onCancel?: () => ModalActionResult;
  onConfirm?: () => ModalActionResult;
}

export interface ModalEntry {
  actions: readonly ModalAction[];
  closeOnEscape: boolean;
  closeOnInteractOutside: boolean;
  content?: ReactNode;
  createdAt: number;
  description?: ReactNode;
  id: ModalId;
  onClose?: () => void;
  open: boolean;
  title: ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export interface ModalApi {
  clear: () => void;
  close: (id: ModalId) => void;
  closeAll: () => void;
  confirm: (options: ModalConfirmOptions) => Promise<boolean>;
  open: (options: ModalOpenOptions) => ModalId;
  update: (id: ModalId, updates: ModalUpdateOptions) => void;
}

export interface ModalObserverStore extends ModalApi {
  getServerSnapshot: () => readonly ModalEntry[];
  getSnapshot: () => readonly ModalEntry[];
  remove: (id: ModalId) => void;
  subscribe: (listener: () => void) => () => void;
}

const emptySnapshot: readonly ModalEntry[] = [];
const listeners = new Set<() => void>();

let modalEntries: readonly ModalEntry[] = emptySnapshot;
let modalIdSequence = 0;

function createModalId(): ModalId {
  modalIdSequence += 1;
  return `modal-${modalIdSequence.toString(36)}`;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function setModalEntries(nextEntries: readonly ModalEntry[]) {
  modalEntries = nextEntries;
  notify();
}

function createModalEntry(options: ModalOpenOptions): ModalEntry {
  const entry: ModalEntry = {
    actions: options.actions ?? [],
    closeOnEscape: options.closeOnEscape ?? true,
    closeOnInteractOutside: options.closeOnInteractOutside ?? true,
    createdAt: Date.now(),
    id: options.id ?? createModalId(),
    open: true,
    title: options.title,
  };

  if (options.content !== undefined) {
    entry.content = options.content;
  }

  if (options.description !== undefined) {
    entry.description = options.description;
  }

  if (options.onClose !== undefined) {
    entry.onClose = options.onClose;
  }

  if (options.size !== undefined) {
    entry.size = options.size;
  }

  return entry;
}

function applyModalUpdates(entry: ModalEntry, updates: ModalUpdateOptions): ModalEntry {
  const nextEntry: ModalEntry = { ...entry };

  if ('actions' in updates) {
    nextEntry.actions = updates.actions ?? [];
  }

  if ('closeOnEscape' in updates && updates.closeOnEscape !== undefined) {
    nextEntry.closeOnEscape = updates.closeOnEscape;
  }

  if ('closeOnInteractOutside' in updates && updates.closeOnInteractOutside !== undefined) {
    nextEntry.closeOnInteractOutside = updates.closeOnInteractOutside;
  }

  if ('content' in updates) {
    if (updates.content === undefined) {
      delete nextEntry.content;
    } else {
      nextEntry.content = updates.content;
    }
  }

  if ('description' in updates) {
    if (updates.description === undefined) {
      delete nextEntry.description;
    } else {
      nextEntry.description = updates.description;
    }
  }

  if ('title' in updates && updates.title !== undefined) {
    nextEntry.title = updates.title;
  }

  return nextEntry;
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return modalEntries;
}

function getServerSnapshot() {
  return emptySnapshot;
}

function getTopModalId() {
  return modalEntries[modalEntries.length - 1]?.id;
}

function open(options: ModalOpenOptions) {
  const nextEntry = createModalEntry(options);
  const existingIndex = modalEntries.findIndex((entry) => entry.id === nextEntry.id);

  if (existingIndex === -1) {
    setModalEntries([...modalEntries, nextEntry]);
    return nextEntry.id;
  }

  setModalEntries(
    modalEntries.map((entry, index) => (index === existingIndex ? nextEntry : entry)),
  );

  return nextEntry.id;
}

function update(id: ModalId, updates: ModalUpdateOptions) {
  let didUpdate = false;
  const nextEntries = modalEntries.map((entry) => {
    if (entry.id !== id) {
      return entry;
    }

    didUpdate = true;
    return applyModalUpdates(entry, updates);
  });

  if (didUpdate) {
    setModalEntries(nextEntries);
  }
}

function close(id: ModalId) {
  if (id !== getTopModalId()) {
    return;
  }

  let didClose = false;
  const onCloseCallbacks: Array<() => void> = [];
  const nextEntries = modalEntries.map((entry) => {
    if (entry.id !== id || !entry.open) {
      return entry;
    }

    didClose = true;
    if (entry.onClose) {
      onCloseCallbacks.push(entry.onClose);
    }

    return { ...entry, open: false };
  });

  if (didClose) {
    setModalEntries(nextEntries);
    onCloseCallbacks.forEach((onClose) => onClose());
  }
}

function closeAll() {
  let didClose = false;
  const onCloseCallbacks: Array<() => void> = [];
  const nextEntries = modalEntries.map((entry) => {
    if (!entry.open) {
      return entry;
    }

    didClose = true;
    if (entry.onClose) {
      onCloseCallbacks.push(entry.onClose);
    }

    return { ...entry, open: false };
  });

  if (didClose) {
    setModalEntries(nextEntries);
    onCloseCallbacks.forEach((onClose) => onClose());
  }
}

function clear() {
  closeAll();
}

function remove(id: ModalId) {
  const nextEntries = modalEntries.filter((entry) => entry.id !== id);

  if (nextEntries.length !== modalEntries.length) {
    setModalEntries(nextEntries);
  }
}

function confirm(options: ModalConfirmOptions) {
  return new Promise<boolean>((resolve) => {
    let isSettled = false;

    function settle(value: boolean) {
      if (isSettled) {
        return;
      }

      isSettled = true;
      resolve(value);
    }

    open({
      ...options,
      actions: [
        {
          intent: 'secondary',
          label: options.cancelLabel ?? getModalLabels().cancel,
          ...(options.cancelLabel == null ? { defaultLabel: 'cancel' as const } : {}),
          onClick: async () => {
            settle(false);
            await options.onCancel?.();
          },
        },
        {
          intent: 'primary',
          isLoading: options.isLoading ?? false,
          label: options.confirmLabel ?? getModalLabels().confirm,
          ...(options.confirmLabel == null ? { defaultLabel: 'confirm' as const } : {}),
          onClick: async () => {
            settle(true);
            await options.onConfirm?.();
          },
        },
      ],
      onClose: () => settle(false),
    });
  });
}

export const modalStore: ModalObserverStore = {
  clear,
  close,
  closeAll,
  confirm,
  getServerSnapshot,
  getSnapshot,
  open,
  remove,
  subscribe,
  update,
};
