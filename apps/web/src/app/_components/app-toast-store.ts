'use client';

import { createToaster, type CreateToasterReturn, type ToastOptions, type ToastPlacement } from '@repo/ui/toast';

type ToastOffsets = Record<'top' | 'right' | 'bottom' | 'left', string>;
export type AppToastPosition = string | Partial<ToastOffsets>;
type AppToastConfig = { placement?: ToastPlacement; position?: AppToastPosition };
export type AppToastCreateOptions = ToastOptions & AppToastConfig;
export type AppToastStatusOptions = Omit<ToastOptions, 'type'> & AppToastConfig;
type AppToaster = CreateToasterReturn;
type AppToastEntry = { id: string; toaster: AppToaster; unsubscribe: () => void };

// Bound visible work and prevent Ark's internal pending queue from growing indefinitely.
const maxToasts = 5;
const maxGroups = 6;
const defaultPosition = '1.5rem';
const entries = new Map<string, AppToastEntry>();
const listeners = new Set<() => void>();
const emptySnapshot: readonly AppToastEntry[] = [];
let snapshot: readonly AppToastEntry[] = emptySnapshot;
let sequence = 0;
let pruneScheduled = false;

function notify() {
  snapshot = Array.from(entries.values());
  listeners.forEach((listener) => listener());
}

function dispose(key: string, entry: AppToastEntry) {
  entries.delete(key);
  entry.unsubscribe();
  entry.toaster.remove();
}

function schedulePrune() {
  if (pruneScheduled) return;
  pruneScheduled = true;
  // Ark publishes before mutating its array. Inspect counts once after the mutation.
  queueMicrotask(() => {
    pruneScheduled = false;
    let changed = false;
    entries.forEach((entry, key) => {
      if (entry.toaster.getCount() !== 0) return;
      dispose(key, entry);
      changed = true;
    });
    if (changed) notify();
  });
}

export function subscribeToastGroups(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    // Defer disposal so a Strict Mode unsubscribe/resubscribe does not drop toasts.
    queueMicrotask(() => {
      if (listeners.size !== 0 || entries.size === 0) return;
      entries.forEach((entry, key) => dispose(key, entry));
      notify();
    });
  };
}

export function getToastGroups() {
  return snapshot;
}

export function getServerToastGroups() {
  return emptySnapshot;
}

function normalizePosition(position: AppToastPosition | undefined) {
  if (!position || typeof position === 'string') return position || defaultPosition;
  return {
    bottom: position.bottom ?? defaultPosition,
    left: position.left ?? defaultPosition,
    right: position.right ?? defaultPosition,
    top: position.top ?? defaultPosition,
  } satisfies ToastOffsets;
}

function getToaster(config: AppToastConfig) {
  const placement = config.placement ?? 'bottom-end';
  const position = normalizePosition(config.position);
  const positionKey = typeof position === 'string' ? position : JSON.stringify(position);
  const key = `${placement}|${positionKey}`;
  const existing = entries.get(key);
  if (existing) return existing.toaster;

  if (entries.size >= maxGroups) {
    const oldest = entries.entries().next().value;
    if (oldest) dispose(oldest[0], oldest[1]);
  }
  const toaster = createToaster({
    duration: 4000,
    gap: 16,
    max: maxToasts,
    offsets: position,
    overlap: true,
    placement,
  });
  entries.set(key, {
    id: `toast-group-${++sequence}`,
    toaster,
    unsubscribe: toaster.subscribe(schedulePrune),
  });
  notify();
  return toaster;
}

function create(options: AppToastCreateOptions): string {
  const toaster = getToaster(options);
  const toastOptions = { ...options };
  delete toastOptions.placement;
  delete toastOptions.position;
  const updating = options.id !== undefined && toaster.isVisible(options.id);
  if (!updating && toaster.getCount() >= maxToasts) {
    const oldest = toaster.getVisibleToasts().at(-1);
    if (oldest?.id) toaster.remove(oldest.id);
  }
  return toaster.create(toastOptions);
}

// No eager store creation, timers or subscriptions at module import.
export const appToast = {
  create,
  dismiss(id?: string) {
    entries.forEach((entry) => entry.toaster.dismiss(id));
  },
  error(options: AppToastStatusOptions) {
    create({ ...options, type: 'error' });
  },
  info(options: AppToastStatusOptions) {
    create({ ...options, type: 'info' });
  },
  loading(options: AppToastStatusOptions) {
    create({ ...options, type: 'loading' });
  },
  remove(id?: string) {
    entries.forEach((entry) => entry.toaster.remove(id));
  },
  success(options: AppToastStatusOptions) {
    create({ ...options, type: 'success' });
  },
  warning(options: AppToastStatusOptions) {
    create({ ...options, type: 'warning' });
  },
} as const;
