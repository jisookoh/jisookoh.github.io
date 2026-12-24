'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BaseSwitchContext,
  BaseSwitchControl,
  BaseSwitchHiddenInput,
  BaseSwitchLabel,
  BaseSwitchRoot,
  BaseSwitchRootProvider,
  BaseSwitchThumb,
} from './base-switch';
import { SwitchStyleProvider, useSwitchStyles } from './switch.context';
import { switchRecipe } from './switch.recipe';
import type {
  SwitchControlProps,
  SwitchHiddenInputProps,
  SwitchLabelProps,
  SwitchRootProps,
  SwitchRootProviderProps,
  SwitchThumbProps,
} from './switch.types';

export const SwitchRoot = forwardRef<HTMLLabelElement, SwitchRootProps>(function SwitchRoot(
  { className, size, ...props },
  ref,
) {
  const s = switchRecipe({ size });

  return (
    <SwitchStyleProvider value={s}>
      <BaseSwitchRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
    </SwitchStyleProvider>
  );
});
SwitchRoot.displayName = 'Switch.Root';

export const SwitchRootProvider = forwardRef<HTMLLabelElement, SwitchRootProviderProps>(
  function SwitchRootProvider({ className, size, ...props }, ref) {
    const s = switchRecipe({ size });

    return (
      <SwitchStyleProvider value={s}>
        <BaseSwitchRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </SwitchStyleProvider>
    );
  },
);
SwitchRootProvider.displayName = 'Switch.RootProvider';

export const SwitchLabel = forwardRef<HTMLSpanElement, SwitchLabelProps>(function SwitchLabel(
  { className, ...props },
  ref,
) {
  const s = useSwitchStyles();

  return <BaseSwitchLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />;
});
SwitchLabel.displayName = 'Switch.Label';

export const SwitchControl = forwardRef<HTMLSpanElement, SwitchControlProps>(function SwitchControl(
  { className, ...props },
  ref,
) {
  const s = useSwitchStyles();

  return (
    <BaseSwitchControl {...props} ref={ref} className={mergeClassNames(s.control, className)} />
  );
});
SwitchControl.displayName = 'Switch.Control';

export const SwitchThumb = forwardRef<HTMLSpanElement, SwitchThumbProps>(function SwitchThumb(
  { className, ...props },
  ref,
) {
  const s = useSwitchStyles();

  return <BaseSwitchThumb {...props} ref={ref} className={mergeClassNames(s.thumb, className)} />;
});
SwitchThumb.displayName = 'Switch.Thumb';

export const SwitchHiddenInput = forwardRef<HTMLInputElement, SwitchHiddenInputProps>(
  function SwitchHiddenInput({ className, role = 'switch', ...props }, ref) {
    const s = useSwitchStyles();

    return (
      <BaseSwitchHiddenInput
        {...props}
        ref={ref}
        role={role}
        className={mergeClassNames(s.hiddenInput, className)}
      />
    );
  },
);
SwitchHiddenInput.displayName = 'Switch.HiddenInput';

export const SwitchContext = BaseSwitchContext;
export const Switch = {
  Context: SwitchContext,
  Control: SwitchControl,
  HiddenInput: SwitchHiddenInput,
  Label: SwitchLabel,
  Root: SwitchRoot,
  RootProvider: SwitchRootProvider,
  Thumb: SwitchThumb,
} as const;
