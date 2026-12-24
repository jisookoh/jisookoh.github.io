'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import { BaseSwapIndicator, BaseSwapRoot, BaseSwapRootProvider } from './base-swap';
import { SwapStyleProvider, useSwapStyles } from './swap.context';
import { swapRecipe } from './swap.recipe';
import type { SwapIndicatorProps, SwapRootProps, SwapRootProviderProps } from './swap.types';
export const SwapRoot = forwardRef<HTMLSpanElement, SwapRootProps>(function SwapRoot(
  { className, size, ...p },
  r,
) {
  const s = swapRecipe({ size });
  return (
    <SwapStyleProvider value={s}>
      <BaseSwapRoot {...p} ref={r} className={mergeClassNames(s.root, className)} />
    </SwapStyleProvider>
  );
});
SwapRoot.displayName = 'Swap.Root';
export const SwapRootProvider = forwardRef<HTMLSpanElement, SwapRootProviderProps>(
  function SwapRootProvider({ className, size, ...p }, r) {
    const s = swapRecipe({ size });
    return (
      <SwapStyleProvider value={s}>
        <BaseSwapRootProvider {...p} ref={r} className={mergeClassNames(s.root, className)} />
      </SwapStyleProvider>
    );
  },
);
SwapRootProvider.displayName = 'Swap.RootProvider';
export const SwapIndicator = forwardRef<HTMLSpanElement, SwapIndicatorProps>(function SwapIndicator(
  { className, ...p },
  r,
) {
  const s = useSwapStyles();
  return <BaseSwapIndicator {...p} ref={r} className={mergeClassNames(s.indicator, className)} />;
});
SwapIndicator.displayName = 'Swap.Indicator';
export const Swap = {
  Indicator: SwapIndicator,
  Root: SwapRoot,
  RootProvider: SwapRootProvider,
} as const;
