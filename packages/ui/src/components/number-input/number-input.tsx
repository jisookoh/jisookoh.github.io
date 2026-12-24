'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseNumberInputContext,
  BaseNumberInputControl,
  BaseNumberInputDecrementTrigger,
  BaseNumberInputIncrementTrigger,
  BaseNumberInputInput,
  BaseNumberInputLabel,
  BaseNumberInputRoot,
  BaseNumberInputRootProvider,
  BaseNumberInputScrubber,
  BaseNumberInputValueText,
} from './base-number-input';
import { NumberInputStyleProvider, useNumberInputStyles } from './number-input.context';
import { numberInputRecipe } from './number-input.recipe';
import type {
  NumberInputControlProps,
  NumberInputDecrementTriggerProps,
  NumberInputIncrementTriggerProps,
  NumberInputInputProps,
  NumberInputLabelProps,
  NumberInputRootProps,
  NumberInputRootProviderProps,
  NumberInputScrubberProps,
  NumberInputValueTextProps,
} from './number-input.types';

export const NumberInputRoot = forwardRef<HTMLDivElement, NumberInputRootProps>(
  function NumberInputRoot({ className, readOnly, size, variant, ...props }, ref) {
    const s = numberInputRecipe({ size, variant });

    return (
      <NumberInputStyleProvider value={s}>
        <BaseNumberInputRoot
          {...props}
          ref={ref}
          data-readonly={readOnly ? '' : undefined}
          className={mergeClassNames(s.root, className)}
          readOnly={readOnly}
        />
      </NumberInputStyleProvider>
    );
  },
);
NumberInputRoot.displayName = 'NumberInput.Root';

export const NumberInputRootProvider = forwardRef<HTMLDivElement, NumberInputRootProviderProps>(
  function NumberInputRootProvider({ className, size, variant, ...props }, ref) {
    const s = numberInputRecipe({ size, variant });

    return (
      <NumberInputStyleProvider value={s}>
        <BaseNumberInputRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </NumberInputStyleProvider>
    );
  },
);
NumberInputRootProvider.displayName = 'NumberInput.RootProvider';

export const NumberInputLabel = forwardRef<HTMLLabelElement, NumberInputLabelProps>(
  function NumberInputLabel({ children, className, required, ...props }, ref) {
    const s = useNumberInputStyles();

    return (
      <BaseNumberInputLabel {...props} ref={ref} className={mergeClassNames(s.label, className)}>
        {children}
        {required ? (
          <span aria-hidden="true" className={s.requiredIndicator}>
            *
          </span>
        ) : null}
      </BaseNumberInputLabel>
    );
  },
);
NumberInputLabel.displayName = 'NumberInput.Label';

export const NumberInputControl = forwardRef<HTMLDivElement, NumberInputControlProps>(
  function NumberInputControl({ className, ...props }, ref) {
    const s = useNumberInputStyles();

    return (
      <BaseNumberInputControl
        {...props}
        ref={ref}
        className={mergeClassNames(s.control, className)}
      />
    );
  },
);
NumberInputControl.displayName = 'NumberInput.Control';

export const NumberInputInput = forwardRef<HTMLInputElement, NumberInputInputProps>(
  function NumberInputInput({ className, ...props }, ref) {
    const s = useNumberInputStyles();

    return (
      <BaseNumberInputInput {...props} ref={ref} className={mergeClassNames(s.input, className)} />
    );
  },
);
NumberInputInput.displayName = 'NumberInput.Input';

export const NumberInputIncrementTrigger = forwardRef<
  HTMLButtonElement,
  NumberInputIncrementTriggerProps
>(function NumberInputIncrementTrigger({ className, ...props }, ref) {
  const s = useNumberInputStyles();

  return (
    <BaseNumberInputIncrementTrigger
      {...props}
      ref={ref}
      className={mergeClassNames(s.incrementTrigger, className)}
    />
  );
});
NumberInputIncrementTrigger.displayName = 'NumberInput.IncrementTrigger';

export const NumberInputDecrementTrigger = forwardRef<
  HTMLButtonElement,
  NumberInputDecrementTriggerProps
>(function NumberInputDecrementTrigger({ className, ...props }, ref) {
  const s = useNumberInputStyles();

  return (
    <BaseNumberInputDecrementTrigger
      {...props}
      ref={ref}
      className={mergeClassNames(s.decrementTrigger, className)}
    />
  );
});
NumberInputDecrementTrigger.displayName = 'NumberInput.DecrementTrigger';

export const NumberInputScrubber = forwardRef<HTMLDivElement, NumberInputScrubberProps>(
  function NumberInputScrubber({ className, ...props }, ref) {
    const s = useNumberInputStyles();

    return (
      <BaseNumberInputScrubber
        {...props}
        ref={ref}
        className={mergeClassNames(s.scrubber, className)}
      />
    );
  },
);
NumberInputScrubber.displayName = 'NumberInput.Scrubber';

export const NumberInputValueText = forwardRef<HTMLSpanElement, NumberInputValueTextProps>(
  function NumberInputValueText({ className, ...props }, ref) {
    const s = useNumberInputStyles();

    return (
      <BaseNumberInputValueText
        {...props}
        ref={ref}
        className={mergeClassNames(s.valueText, className)}
      />
    );
  },
);
NumberInputValueText.displayName = 'NumberInput.ValueText';

export const NumberInputContext = BaseNumberInputContext;

export const NumberInput = {
  Context: NumberInputContext,
  Control: NumberInputControl,
  DecrementTrigger: NumberInputDecrementTrigger,
  IncrementTrigger: NumberInputIncrementTrigger,
  Input: NumberInputInput,
  Label: NumberInputLabel,
  Root: NumberInputRoot,
  RootProvider: NumberInputRootProvider,
  Scrubber: NumberInputScrubber,
  ValueText: NumberInputValueText,
} as const;
