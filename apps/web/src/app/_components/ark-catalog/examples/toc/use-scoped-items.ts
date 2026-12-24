'use client';

import { useId, useMemo } from 'react';

/** Heading ids belong to the document, even when each preview scrolls independently. */
export function useScopedItems<T extends { value: string }>(items: T[]): T[] {
  const instanceId = useId();
  return useMemo(
    () => items.map((item) => ({ ...item, value: `${instanceId}-${item.value}` })),
    [instanceId, items],
  );
}
