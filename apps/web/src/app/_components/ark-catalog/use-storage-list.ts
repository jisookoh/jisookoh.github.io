'use client';

import { useSyncExternalStore } from 'react';

export const FAVORITES_KEY = 'catalog-favorites';
export const RECENT_KEY = 'catalog-recent';

const EVENT_PREFIX = 'catalog-storage:';
const cache = new Map<string, { raw: string | null; items: readonly string[] }>();
const EMPTY: readonly string[] = [];

function parseList(raw: string | null): readonly string[] {
  if (!raw) return EMPTY;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return EMPTY;
  }
}

export function readStorageList(key: string): readonly string[] {
  try {
    const raw = localStorage.getItem(key);
    const cached = cache.get(key);
    if (cached && cached.raw === raw) return cached.items;
    const items = parseList(raw);
    cache.set(key, { raw, items });
    return items;
  } catch {
    return EMPTY;
  }
}

export function writeStorageList(key: string, items: readonly string[]) {
  try {
    const raw = JSON.stringify(items);
    localStorage.setItem(key, raw);
    cache.set(key, { raw, items });
  } catch {}
  window.dispatchEvent(new Event(`${EVENT_PREFIX}${key}`));
}

export function toggleStorageListItem(key: string, id: string) {
  const current = readStorageList(key);
  const next = current.includes(id) ? current.filter((item) => item !== id) : [id, ...current];
  writeStorageList(key, next);
}

export function recordRecentItem(id: string, limit = 6) {
  const current = readStorageList(RECENT_KEY);
  const next = [id, ...current.filter((item) => item !== id)].slice(0, limit);
  writeStorageList(RECENT_KEY, next);
}

function subscribe(key: string, callback: () => void) {
  const eventName = `${EVENT_PREFIX}${key}`;
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === key) callback();
  };
  window.addEventListener(eventName, callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener('storage', onStorage);
  };
}

/**
 * Returns `null` during SSR/hydration and the parsed `localStorage` array on the client.
 * Replaces manual `useEffect` + `useState` + custom event listener boilerplate.
 */
export function useStorageList(key: string): readonly string[] | null {
  return useSyncExternalStore(
    (onStoreChange) => subscribe(key, onStoreChange),
    () => readStorageList(key),
    () => null,
  );
}
