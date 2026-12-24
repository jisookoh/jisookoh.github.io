'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BaseRadioGroupContext,
  BaseRadioGroupIndicator,
  BaseRadioGroupItem,
  BaseRadioGroupItemContext,
  BaseRadioGroupItemControl,
  BaseRadioGroupItemHiddenInput,
  BaseRadioGroupItemText,
  BaseRadioGroupLabel,
  BaseRadioGroupRoot,
  BaseRadioGroupRootProvider,
} from './base-radio-group';
import { RadioGroupStyleProvider, useRadioGroupStyles } from './radio-group.context';
import { radioGroupRecipe } from './radio-group.recipe';
import type {
  RadioGroupIndicatorProps,
  RadioGroupItemControlProps,
  RadioGroupItemHiddenInputProps,
  RadioGroupItemProps,
  RadioGroupItemTextProps,
  RadioGroupLabelProps,
  RadioGroupRootProps,
  RadioGroupRootProviderProps,
} from './radio-group.types';

export const RadioGroupRoot = forwardRef<HTMLDivElement, RadioGroupRootProps>(
  function RadioGroupRoot({ className, size, ...props }, ref) {
    const s = radioGroupRecipe({ size });
    return (
      <RadioGroupStyleProvider value={s}>
        <BaseRadioGroupRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
      </RadioGroupStyleProvider>
    );
  },
);
RadioGroupRoot.displayName = 'RadioGroup.Root';

export const RadioGroupRootProvider = forwardRef<HTMLDivElement, RadioGroupRootProviderProps>(
  function RadioGroupRootProvider({ className, size, ...props }, ref) {
    const s = radioGroupRecipe({ size });
    return (
      <RadioGroupStyleProvider value={s}>
        <BaseRadioGroupRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </RadioGroupStyleProvider>
    );
  },
);
RadioGroupRootProvider.displayName = 'RadioGroup.RootProvider';

export const RadioGroupLabel = forwardRef<HTMLSpanElement, RadioGroupLabelProps>(
  function RadioGroupLabel({ className, ...props }, ref) {
    const s = useRadioGroupStyles();
    return (
      <BaseRadioGroupLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />
    );
  },
);
RadioGroupLabel.displayName = 'RadioGroup.Label';

export const RadioGroupItem = forwardRef<HTMLLabelElement, RadioGroupItemProps>(
  function RadioGroupItem({ className, ...props }, ref) {
    const s = useRadioGroupStyles();
    return (
      <BaseRadioGroupItem {...props} ref={ref} className={mergeClassNames(s.item, className)} />
    );
  },
);
RadioGroupItem.displayName = 'RadioGroup.Item';

export const RadioGroupItemControl = forwardRef<HTMLDivElement, RadioGroupItemControlProps>(
  function RadioGroupItemControl({ className, ...props }, ref) {
    const s = useRadioGroupStyles();
    return (
      <BaseRadioGroupItemControl
        {...props}
        ref={ref}
        className={mergeClassNames(s.itemControl, className)}
      />
    );
  },
);
RadioGroupItemControl.displayName = 'RadioGroup.ItemControl';

export const RadioGroupItemText = forwardRef<HTMLSpanElement, RadioGroupItemTextProps>(
  function RadioGroupItemText({ className, ...props }, ref) {
    const s = useRadioGroupStyles();
    return (
      <BaseRadioGroupItemText
        {...props}
        ref={ref}
        className={mergeClassNames(s.itemText, className)}
      />
    );
  },
);
RadioGroupItemText.displayName = 'RadioGroup.ItemText';

export const RadioGroupItemHiddenInput = forwardRef<
  HTMLInputElement,
  RadioGroupItemHiddenInputProps
>(function RadioGroupItemHiddenInput({ className, ...props }, ref) {
  const s = useRadioGroupStyles();
  return (
    <BaseRadioGroupItemHiddenInput
      {...props}
      ref={ref}
      className={mergeClassNames(s.itemHiddenInput, className)}
    />
  );
});
RadioGroupItemHiddenInput.displayName = 'RadioGroup.ItemHiddenInput';

export const RadioGroupIndicator = forwardRef<HTMLDivElement, RadioGroupIndicatorProps>(
  function RadioGroupIndicator({ className, ...props }, ref) {
    const s = useRadioGroupStyles();
    return (
      <BaseRadioGroupIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(s.indicator, className)}
      />
    );
  },
);
RadioGroupIndicator.displayName = 'RadioGroup.Indicator';

export const RadioGroupContext = BaseRadioGroupContext;
export const RadioGroupItemContext = BaseRadioGroupItemContext;
export const RadioGroup = {
  Context: RadioGroupContext,
  Indicator: RadioGroupIndicator,
  Item: RadioGroupItem,
  ItemContext: RadioGroupItemContext,
  ItemControl: RadioGroupItemControl,
  ItemHiddenInput: RadioGroupItemHiddenInput,
  ItemText: RadioGroupItemText,
  Label: RadioGroupLabel,
  Root: RadioGroupRoot,
  RootProvider: RadioGroupRootProvider,
} as const;
