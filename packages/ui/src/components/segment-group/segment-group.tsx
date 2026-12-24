'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BaseSegmentGroupContext,
  BaseSegmentGroupIndicator,
  BaseSegmentGroupItem,
  BaseSegmentGroupItemContext,
  BaseSegmentGroupItemControl,
  BaseSegmentGroupItemHiddenInput,
  BaseSegmentGroupItemText,
  BaseSegmentGroupLabel,
  BaseSegmentGroupRoot,
  BaseSegmentGroupRootProvider,
} from './base-segment-group';
import { SegmentGroupStyleProvider, useSegmentGroupStyles } from './segment-group.context';
import { segmentGroupRecipe } from './segment-group.recipe';
import type {
  SegmentGroupIndicatorProps,
  SegmentGroupItemControlProps,
  SegmentGroupItemHiddenInputProps,
  SegmentGroupItemProps,
  SegmentGroupItemTextProps,
  SegmentGroupLabelProps,
  SegmentGroupRootProps,
  SegmentGroupRootProviderProps,
} from './segment-group.types';

export const SegmentGroupRoot = forwardRef<HTMLDivElement, SegmentGroupRootProps>(
  function SegmentGroupRoot({ className, size, variant, ...props }, ref) {
    const s = segmentGroupRecipe({ size, variant });
    return (
      <SegmentGroupStyleProvider value={s}>
        <BaseSegmentGroupRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
      </SegmentGroupStyleProvider>
    );
  },
);
SegmentGroupRoot.displayName = 'SegmentGroup.Root';

export const SegmentGroupRootProvider = forwardRef<HTMLDivElement, SegmentGroupRootProviderProps>(
  function SegmentGroupRootProvider({ className, size, variant, ...props }, ref) {
    const s = segmentGroupRecipe({ size, variant });
    return (
      <SegmentGroupStyleProvider value={s}>
        <BaseSegmentGroupRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </SegmentGroupStyleProvider>
    );
  },
);
SegmentGroupRootProvider.displayName = 'SegmentGroup.RootProvider';

export const SegmentGroupLabel = forwardRef<HTMLSpanElement, SegmentGroupLabelProps>(
  function SegmentGroupLabel({ className, ...props }, ref) {
    const s = useSegmentGroupStyles();
    return (
      <BaseSegmentGroupLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />
    );
  },
);
SegmentGroupLabel.displayName = 'SegmentGroup.Label';

export const SegmentGroupItem = forwardRef<HTMLLabelElement, SegmentGroupItemProps>(
  function SegmentGroupItem({ className, ...props }, ref) {
    const s = useSegmentGroupStyles();
    return (
      <BaseSegmentGroupItem {...props} ref={ref} className={mergeClassNames(s.item, className)} />
    );
  },
);
SegmentGroupItem.displayName = 'SegmentGroup.Item';

export const SegmentGroupItemControl = forwardRef<HTMLDivElement, SegmentGroupItemControlProps>(
  function SegmentGroupItemControl({ className, ...props }, ref) {
    const s = useSegmentGroupStyles();
    return (
      <BaseSegmentGroupItemControl
        {...props}
        ref={ref}
        className={mergeClassNames(s.itemControl, className)}
      />
    );
  },
);
SegmentGroupItemControl.displayName = 'SegmentGroup.ItemControl';

export const SegmentGroupItemText = forwardRef<HTMLSpanElement, SegmentGroupItemTextProps>(
  function SegmentGroupItemText({ className, ...props }, ref) {
    const s = useSegmentGroupStyles();
    return (
      <BaseSegmentGroupItemText
        {...props}
        ref={ref}
        className={mergeClassNames(s.itemText, className)}
      />
    );
  },
);
SegmentGroupItemText.displayName = 'SegmentGroup.ItemText';

export const SegmentGroupItemHiddenInput = forwardRef<
  HTMLInputElement,
  SegmentGroupItemHiddenInputProps
>(function SegmentGroupItemHiddenInput({ className, ...props }, ref) {
  const s = useSegmentGroupStyles();
  return (
    <BaseSegmentGroupItemHiddenInput
      {...props}
      ref={ref}
      className={mergeClassNames(s.itemHiddenInput, className)}
    />
  );
});
SegmentGroupItemHiddenInput.displayName = 'SegmentGroup.ItemHiddenInput';

export const SegmentGroupIndicator = forwardRef<HTMLDivElement, SegmentGroupIndicatorProps>(
  function SegmentGroupIndicator({ className, ...props }, ref) {
    const s = useSegmentGroupStyles();
    return (
      <BaseSegmentGroupIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(s.indicator, className)}
      />
    );
  },
);
SegmentGroupIndicator.displayName = 'SegmentGroup.Indicator';

export const SegmentGroupContext = BaseSegmentGroupContext;
export const SegmentGroupItemContext = BaseSegmentGroupItemContext;
export const SegmentGroup = {
  Context: SegmentGroupContext,
  Indicator: SegmentGroupIndicator,
  Item: SegmentGroupItem,
  ItemContext: SegmentGroupItemContext,
  ItemControl: SegmentGroupItemControl,
  ItemHiddenInput: SegmentGroupItemHiddenInput,
  ItemText: SegmentGroupItemText,
  Label: SegmentGroupLabel,
  Root: SegmentGroupRoot,
  RootProvider: SegmentGroupRootProvider,
} as const;
