'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BasePinInputContext,
  BasePinInputControl,
  BasePinInputHiddenInput,
  BasePinInputInput,
  BasePinInputLabel,
  BasePinInputRoot,
  BasePinInputRootProvider,
} from './base-pin-input';
import { PinInputStyleProvider, usePinInputStyles } from './pin-input.context';
import { pinInputRecipe } from './pin-input.recipe';
import type {
  PinInputControlProps,
  PinInputHiddenInputProps,
  PinInputInputProps,
  PinInputLabelProps,
  PinInputRootProps,
  PinInputRootProviderProps,
} from './pin-input.types';

export const PinInputRoot = forwardRef<HTMLDivElement, PinInputRootProps>(function PinInputRoot(
  { className, size, variant, ...props },
  ref,
) {
  const styles = pinInputRecipe({ size, variant });

  return (
    <PinInputStyleProvider value={styles}>
      <BasePinInputRoot {...props} ref={ref} className={mergeClassNames(styles.root, className)} />
    </PinInputStyleProvider>
  );
});
PinInputRoot.displayName = 'PinInput.Root';

export const PinInputRootProvider = forwardRef<HTMLDivElement, PinInputRootProviderProps>(
  function PinInputRootProvider({ className, size, variant, ...props }, ref) {
    const styles = pinInputRecipe({ size, variant });

    return (
      <PinInputStyleProvider value={styles}>
        <BasePinInputRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </PinInputStyleProvider>
    );
  },
);
PinInputRootProvider.displayName = 'PinInput.RootProvider';

export const PinInputLabel = forwardRef<HTMLLabelElement, PinInputLabelProps>(
  function PinInputLabel({ children, className, required, ...props }, ref) {
    const styles = usePinInputStyles();

    return (
      <BasePinInputLabel {...props} ref={ref} className={mergeClassNames(styles.label, className)}>
        {children}
        {required ? (
          <span aria-hidden="true" className={styles.requiredIndicator}>
            *
          </span>
        ) : null}
      </BasePinInputLabel>
    );
  },
);
PinInputLabel.displayName = 'PinInput.Label';

export const PinInputControl = forwardRef<HTMLDivElement, PinInputControlProps>(
  function PinInputControl({ className, ...props }, ref) {
    const styles = usePinInputStyles();

    return (
      <BasePinInputControl
        {...props}
        ref={ref}
        className={mergeClassNames(styles.control, className)}
      />
    );
  },
);
PinInputControl.displayName = 'PinInput.Control';

export const PinInputInput = forwardRef<HTMLInputElement, PinInputInputProps>(
  function PinInputInput({ className, ...props }, ref) {
    const styles = usePinInputStyles();

    return (
      <BasePinInputInput
        {...props}
        ref={ref}
        className={mergeClassNames(styles.input, className)}
      />
    );
  },
);
PinInputInput.displayName = 'PinInput.Input';

export const PinInputHiddenInput = forwardRef<HTMLInputElement, PinInputHiddenInputProps>(
  function PinInputHiddenInput({ className, ...props }, ref) {
    const styles = usePinInputStyles();

    return (
      <BasePinInputHiddenInput
        {...props}
        ref={ref}
        className={mergeClassNames(styles.hiddenInput, className)}
      />
    );
  },
);
PinInputHiddenInput.displayName = 'PinInput.HiddenInput';

export const PinInputContext = BasePinInputContext;

export const PinInput = {
  Context: PinInputContext,
  Control: PinInputControl,
  HiddenInput: PinInputHiddenInput,
  Input: PinInputInput,
  Label: PinInputLabel,
  Root: PinInputRoot,
  RootProvider: PinInputRootProvider,
} as const;
