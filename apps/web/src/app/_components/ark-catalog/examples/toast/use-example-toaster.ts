'use client';

import { createToaster, type CreateToasterProps } from '@repo/ui/toast';
import { useEffect, useId, useState } from 'react';

/** Each mounted demo owns its notifications and releases them on navigation. */
export function useExampleToaster(options: CreateToasterProps) {
  const exampleId = useId();
  const [toaster] = useState(() => {
    const store = createToaster({ max: 4, ...options });
    const pending = new Set<string>();
    const create = store.create;
    let sequence = 0;
    store.create = (data) => {
      // Ark's visible limit does not bound its queue; keep repeated demo clicks finite.
      if (pending.size >= 12) {
        store.remove();
        pending.clear();
      }
      const id = data.id ?? `${exampleId}-${++sequence}`;
      pending.add(id);
      return create({
        ...data,
        id,
        onStatusChange(details) {
          if (details.status === 'unmounted') pending.delete(id);
          data.onStatusChange?.(details);
        },
      });
    };
    for (const type of ['success', 'error', 'warning', 'info', 'loading'] as const) {
      store[type] = (data) => { store.create({ ...data, type }); };
    }
    return store;
  });
  useEffect(() => () => toaster.remove(), [toaster]);
  return toaster;
}

