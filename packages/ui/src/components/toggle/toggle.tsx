'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import { BaseToggleContext, BaseToggleIndicator, BaseToggleRoot } from './base-toggle';
import { ToggleStyleProvider, useToggleStyles } from './toggle.context';
import { toggleRecipe } from './toggle.recipe';
import type { ToggleIndicatorProps, ToggleRootProps } from './toggle.types';

export const ToggleRoot = forwardRef<HTMLButtonElement, ToggleRootProps>(function ToggleRoot(
  { className, size, ...props },
  ref,
) {
  const s = toggleRecipe({ size });

  return (
    <ToggleStyleProvider value={s}>
      <BaseToggleRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
    </ToggleStyleProvider>
  );
});
ToggleRoot.displayName = 'Toggle.Root';

export const ToggleIndicator = forwardRef<HTMLDivElement, ToggleIndicatorProps>(
  function ToggleIndicator({ className, ...props }, ref) {
    const s = useToggleStyles();

    return (
      <BaseToggleIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(s.indicator, className)}
      />
    );
  },
);
ToggleIndicator.displayName = 'Toggle.Indicator';

export const ToggleContext = BaseToggleContext;
export const Toggle = {
  Context: ToggleContext,
  Indicator: ToggleIndicator,
  Root: ToggleRoot,
} as const;
