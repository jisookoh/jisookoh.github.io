'use client';

import { createContext, useContext } from 'react';
import type { Provider } from 'react';

export interface StrictContextOptions {
  displayName: string;
  errorMessage?: string;
}

export interface StrictContext<T> {
  Provider: Provider<T>;
  useContext: () => T;
}

export function createStrictContext<T>({
  displayName,
  errorMessage,
}: StrictContextOptions): StrictContext<T> {
  const Context = createContext<T | undefined>(undefined);
  Context.displayName = displayName;

  function useStrictContext(): T {
    const value = useContext(Context);

    if (value === undefined) {
      throw new Error(
        errorMessage ?? `${displayName} must be used within its corresponding Provider.`,
      );
    }

    return value;
  }

  return {
    Provider: Context.Provider,
    useContext: useStrictContext,
  };
}
