'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BaseCheckboxContext,
  BaseCheckboxControl,
  BaseCheckboxGroup,
  BaseCheckboxGroupProvider,
  BaseCheckboxHiddenInput,
  BaseCheckboxIndicator,
  BaseCheckboxLabel,
  BaseCheckboxRoot,
  BaseCheckboxRootProvider,
} from './base-checkbox';
import { CheckboxStyleProvider, useCheckboxStyles } from './checkbox.context';
import { checkboxRecipe } from './checkbox.recipe';
import type {
  CheckboxControlProps,
  CheckboxGroupProps,
  CheckboxGroupProviderProps,
  CheckboxHiddenInputProps,
  CheckboxIndicatorProps,
  CheckboxLabelProps,
  CheckboxRootProps,
  CheckboxRootProviderProps,
} from './checkbox.types';

export const CheckboxRoot = forwardRef<HTMLLabelElement, CheckboxRootProps>(function CheckboxRoot(
  { className, size, ...props },
  ref,
) {
  const s = checkboxRecipe({ size });
  return (
    <CheckboxStyleProvider value={s}>
      <BaseCheckboxRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
    </CheckboxStyleProvider>
  );
});
CheckboxRoot.displayName = 'Checkbox.Root';

export const CheckboxRootProvider = forwardRef<HTMLLabelElement, CheckboxRootProviderProps>(
  function CheckboxRootProvider({ className, size, ...props }, ref) {
    const s = checkboxRecipe({ size });
    return (
      <CheckboxStyleProvider value={s}>
        <BaseCheckboxRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </CheckboxStyleProvider>
    );
  },
);
CheckboxRootProvider.displayName = 'Checkbox.RootProvider';

export const CheckboxGroup = forwardRef<HTMLDivElement, CheckboxGroupProps>(function CheckboxGroup(
  { className, size, ...props },
  ref,
) {
  const s = checkboxRecipe({ size });
  return (
    <CheckboxStyleProvider value={s}>
      <BaseCheckboxGroup {...props} ref={ref} className={mergeClassNames(s.group, className)} />
    </CheckboxStyleProvider>
  );
});
CheckboxGroup.displayName = 'Checkbox.Group';

export const CheckboxGroupProvider = forwardRef<HTMLDivElement, CheckboxGroupProviderProps>(
  function CheckboxGroupProvider({ className, size, ...props }, ref) {
    const s = checkboxRecipe({ size });
    return (
      <CheckboxStyleProvider value={s}>
        <BaseCheckboxGroupProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.group, className)}
        />
      </CheckboxStyleProvider>
    );
  },
);
CheckboxGroupProvider.displayName = 'Checkbox.GroupProvider';

export const CheckboxLabel = forwardRef<HTMLSpanElement, CheckboxLabelProps>(function CheckboxLabel(
  { className, ...props },
  ref,
) {
  const s = useCheckboxStyles();
  return <BaseCheckboxLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />;
});
CheckboxLabel.displayName = 'Checkbox.Label';
export const CheckboxControl = forwardRef<HTMLDivElement, CheckboxControlProps>(
  function CheckboxControl({ className, ...props }, ref) {
    const s = useCheckboxStyles();
    return (
      <BaseCheckboxControl {...props} ref={ref} className={mergeClassNames(s.control, className)} />
    );
  },
);
CheckboxControl.displayName = 'Checkbox.Control';

export const CheckboxIndicator = forwardRef<HTMLDivElement, CheckboxIndicatorProps>(
  function CheckboxIndicator({ className, ...props }, ref) {
    const s = useCheckboxStyles();
    return (
      <BaseCheckboxIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(s.indicator, className)}
      />
    );
  },
);
CheckboxIndicator.displayName = 'Checkbox.Indicator';

export const CheckboxHiddenInput = forwardRef<HTMLInputElement, CheckboxHiddenInputProps>(
  function CheckboxHiddenInput({ className, ...props }, ref) {
    const s = useCheckboxStyles();
    return (
      <BaseCheckboxHiddenInput
        {...props}
        ref={ref}
        className={mergeClassNames(s.hiddenInput, className)}
      />
    );
  },
);
CheckboxHiddenInput.displayName = 'Checkbox.HiddenInput';

export const CheckboxContext = BaseCheckboxContext;
export const Checkbox = {
  Context: CheckboxContext,
  Control: CheckboxControl,
  Group: CheckboxGroup,
  GroupProvider: CheckboxGroupProvider,
  HiddenInput: CheckboxHiddenInput,
  Indicator: CheckboxIndicator,
  Label: CheckboxLabel,
  Root: CheckboxRoot,
  RootProvider: CheckboxRootProvider,
} as const;
