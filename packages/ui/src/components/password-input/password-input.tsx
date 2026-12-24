'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BasePasswordInputContext,
  BasePasswordInputControl,
  BasePasswordInputIndicator,
  BasePasswordInputInput,
  BasePasswordInputLabel,
  BasePasswordInputRoot,
  BasePasswordInputRootProvider,
  BasePasswordInputVisibilityTrigger,
} from './base-password-input';
import { PasswordInputStyleProvider, usePasswordInputStyles } from './password-input.context';
import { passwordInputRecipe } from './password-input.recipe';
import type {
  PasswordInputControlProps,
  PasswordInputIndicatorProps,
  PasswordInputInputProps,
  PasswordInputLabelProps,
  PasswordInputRootProps,
  PasswordInputRootProviderProps,
  PasswordInputVisibilityTriggerProps,
} from './password-input.types';

export const PasswordInputRoot = forwardRef<HTMLDivElement, PasswordInputRootProps>(
  function PasswordInputRoot({ className, size, ...props }, ref) {
    const s = passwordInputRecipe({ size });
    return (
      <PasswordInputStyleProvider value={s}>
        <BasePasswordInputRoot
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </PasswordInputStyleProvider>
    );
  },
);
PasswordInputRoot.displayName = 'PasswordInput.Root';

export const PasswordInputRootProvider = forwardRef<HTMLDivElement, PasswordInputRootProviderProps>(
  function PasswordInputRootProvider({ className, size, ...props }, ref) {
    const s = passwordInputRecipe({ size });
    return (
      <PasswordInputStyleProvider value={s}>
        <BasePasswordInputRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </PasswordInputStyleProvider>
    );
  },
);
PasswordInputRootProvider.displayName = 'PasswordInput.RootProvider';

export const PasswordInputLabel = forwardRef<HTMLLabelElement, PasswordInputLabelProps>(
  function PasswordInputLabel({ className, ...props }, ref) {
    const s = usePasswordInputStyles();
    return (
      <BasePasswordInputLabel
        {...props}
        ref={ref}
        className={mergeClassNames(s.label, className)}
      />
    );
  },
);
PasswordInputLabel.displayName = 'PasswordInput.Label';

export const PasswordInputControl = forwardRef<HTMLDivElement, PasswordInputControlProps>(
  function PasswordInputControl({ className, ...props }, ref) {
    const s = usePasswordInputStyles();
    return (
      <BasePasswordInputControl
        {...props}
        ref={ref}
        className={mergeClassNames(s.control, className)}
      />
    );
  },
);
PasswordInputControl.displayName = 'PasswordInput.Control';

export const PasswordInputInput = forwardRef<HTMLInputElement, PasswordInputInputProps>(
  function PasswordInputInput({ className, ...props }, ref) {
    const s = usePasswordInputStyles();
    return (
      <BasePasswordInputInput
        {...props}
        ref={ref}
        className={mergeClassNames(s.input, className)}
      />
    );
  },
);
PasswordInputInput.displayName = 'PasswordInput.Input';

export const PasswordInputVisibilityTrigger = forwardRef<
  HTMLButtonElement,
  PasswordInputVisibilityTriggerProps
>(function PasswordInputVisibilityTrigger({ className, ...props }, ref) {
  const s = usePasswordInputStyles();
  return (
    <BasePasswordInputVisibilityTrigger
      {...props}
      ref={ref}
      className={mergeClassNames(s.visibilityTrigger, className)}
    />
  );
});
PasswordInputVisibilityTrigger.displayName = 'PasswordInput.VisibilityTrigger';

export const PasswordInputIndicator = forwardRef<HTMLSpanElement, PasswordInputIndicatorProps>(
  function PasswordInputIndicator({ className, ...props }, ref) {
    const s = usePasswordInputStyles();
    return (
      <BasePasswordInputIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(s.indicator, className)}
      />
    );
  },
);
PasswordInputIndicator.displayName = 'PasswordInput.Indicator';

export const PasswordInputContext = BasePasswordInputContext;
export const PasswordInput = {
  Context: PasswordInputContext,
  Control: PasswordInputControl,
  Indicator: PasswordInputIndicator,
  Input: PasswordInputInput,
  Label: PasswordInputLabel,
  Root: PasswordInputRoot,
  RootProvider: PasswordInputRootProvider,
  VisibilityTrigger: PasswordInputVisibilityTrigger,
} as const;
