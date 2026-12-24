import type { Ref, RefCallback } from 'react';

type RefCleanup = ReturnType<RefCallback<unknown>>;

function assignRef<T>(ref: Ref<T> | undefined, value: T | null): RefCleanup {
  if (typeof ref === 'function') {
    return ref(value);
  }

  if (ref !== null && ref !== undefined) {
    ref.current = value;
  }
}

export function composeRefs<T>(...refs: ReadonlyArray<Ref<T> | undefined>): RefCallback<T> {
  return (node) => {
    const cleanups = refs.map((ref) => assignRef(ref, node));

    return () => {
      cleanups.forEach((cleanup, index) => {
        if (typeof cleanup === 'function') {
          cleanup();
          return;
        }

        assignRef(refs[index], null);
      });
    };
  };
}
