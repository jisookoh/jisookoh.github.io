'use client';

import type { CollectionItem } from '@ark-ui/react/select';
import { forwardRef } from 'react';
import type { Ref } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseSelectClearTrigger,
  BaseSelectContent,
  BaseSelectContext,
  BaseSelectControl,
  BaseSelectHiddenSelect,
  BaseSelectIndicator,
  BaseSelectItem,
  BaseSelectItemContext,
  BaseSelectItemGroup,
  BaseSelectItemGroupLabel,
  BaseSelectItemIndicator,
  BaseSelectItemText,
  BaseSelectLabel,
  BaseSelectList,
  BaseSelectPortal,
  BaseSelectPositioner,
  BaseSelectRoot,
  BaseSelectRootProvider,
  BaseSelectTrigger,
  BaseSelectValueText,
} from './base-select';
import { SelectStyleProvider, useSelectStyles } from './select.context';
import { selectRecipe } from './select.recipe';
import type {
  SelectClearTriggerProps,
  SelectContentProps,
  SelectControlProps,
  SelectHiddenSelectProps,
  SelectIndicatorProps,
  SelectItemGroupLabelProps,
  SelectItemGroupProps,
  SelectItemIndicatorProps,
  SelectItemProps,
  SelectItemTextProps,
  SelectLabelProps,
  SelectListProps,
  SelectPortalProps,
  SelectPositionerProps,
  SelectRootComponent,
  SelectRootProps,
  SelectRootProviderComponent,
  SelectRootProviderProps,
  SelectTriggerProps,
  SelectValueTextProps,
} from './select.types';

export const SelectRoot = (<T extends CollectionItem>({
  className,
  size,
  variant,
  ref,
  ...props
}: SelectRootProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = selectRecipe({ size, variant });
  return (
    <SelectStyleProvider value={styles}>
      <BaseSelectRoot {...props} ref={ref} className={mergeClassNames(styles.root, className)} />
    </SelectStyleProvider>
  );
}) as SelectRootComponent;
SelectRoot.displayName = 'Select.Root';

export const SelectRootProvider = (<T extends CollectionItem>({
  className,
  size,
  variant,
  ref,
  ...props
}: SelectRootProviderProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = selectRecipe({ size, variant });
  return (
    <SelectStyleProvider value={styles}>
      <BaseSelectRootProvider
        {...props}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </SelectStyleProvider>
  );
}) as SelectRootProviderComponent;
SelectRootProvider.displayName = 'Select.RootProvider';

export const SelectLabel = forwardRef<HTMLLabelElement, SelectLabelProps>(function SelectLabel(
  { className, ...props },
  ref,
) {
  const styles = useSelectStyles();
  return (
    <BaseSelectLabel {...props} ref={ref} className={mergeClassNames(styles.label, className)} />
  );
});
SelectLabel.displayName = 'Select.Label';

export const SelectControl = forwardRef<HTMLDivElement, SelectControlProps>(function SelectControl(
  { className, ...props },
  ref,
) {
  const styles = useSelectStyles();
  return (
    <BaseSelectControl
      {...props}
      ref={ref}
      className={mergeClassNames(styles.control, className)}
    />
  );
});
SelectControl.displayName = 'Select.Control';

export const SelectTrigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(
  function SelectTrigger({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.trigger, className)}
      />
    );
  },
);
SelectTrigger.displayName = 'Select.Trigger';

export const SelectValueText = forwardRef<HTMLSpanElement, SelectValueTextProps>(
  function SelectValueText({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectValueText
        {...props}
        ref={ref}
        className={mergeClassNames(styles.valueText, className)}
      />
    );
  },
);
SelectValueText.displayName = 'Select.ValueText';

export const SelectIndicator = forwardRef<HTMLDivElement, SelectIndicatorProps>(
  function SelectIndicator({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(styles.indicator, className)}
      />
    );
  },
);
SelectIndicator.displayName = 'Select.Indicator';

export const SelectClearTrigger = forwardRef<HTMLButtonElement, SelectClearTriggerProps>(
  function SelectClearTrigger({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectClearTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.clearTrigger, className)}
      />
    );
  },
);
SelectClearTrigger.displayName = 'Select.ClearTrigger';

export const SelectPositioner = forwardRef<HTMLDivElement, SelectPositionerProps>(
  function SelectPositioner({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectPositioner
        {...props}
        ref={ref}
        className={mergeClassNames(styles.positioner, className)}
      />
    );
  },
);
SelectPositioner.displayName = 'Select.Positioner';

export const SelectContent = forwardRef<HTMLDivElement, SelectContentProps>(function SelectContent(
  { className, ...props },
  ref,
) {
  const styles = useSelectStyles();
  return (
    <BaseSelectContent
      {...props}
      ref={ref}
      className={mergeClassNames(styles.content, className)}
    />
  );
});
SelectContent.displayName = 'Select.Content';

export const SelectList = forwardRef<HTMLDivElement, SelectListProps>(function SelectList(
  { className, ...props },
  ref,
) {
  const styles = useSelectStyles();
  return (
    <BaseSelectList {...props} ref={ref} className={mergeClassNames(styles.list, className)} />
  );
});
SelectList.displayName = 'Select.List';

export const SelectItemGroup = forwardRef<HTMLDivElement, SelectItemGroupProps>(
  function SelectItemGroup({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectItemGroup
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemGroup, className)}
      />
    );
  },
);
SelectItemGroup.displayName = 'Select.ItemGroup';

export const SelectItemGroupLabel = forwardRef<HTMLDivElement, SelectItemGroupLabelProps>(
  function SelectItemGroupLabel({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectItemGroupLabel
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemGroupLabel, className)}
      />
    );
  },
);
SelectItemGroupLabel.displayName = 'Select.ItemGroupLabel';

export const SelectItem = forwardRef<HTMLDivElement, SelectItemProps>(function SelectItem(
  { className, ...props },
  ref,
) {
  const styles = useSelectStyles();
  return (
    <BaseSelectItem {...props} ref={ref} className={mergeClassNames(styles.item, className)} />
  );
});
SelectItem.displayName = 'Select.Item';

export const SelectItemText = forwardRef<HTMLDivElement, SelectItemTextProps>(
  function SelectItemText({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectItemText
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemText, className)}
      />
    );
  },
);
SelectItemText.displayName = 'Select.ItemText';

export const SelectItemIndicator = forwardRef<HTMLDivElement, SelectItemIndicatorProps>(
  function SelectItemIndicator({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectItemIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemIndicator, className)}
      />
    );
  },
);
SelectItemIndicator.displayName = 'Select.ItemIndicator';

export const SelectHiddenSelect = forwardRef<HTMLSelectElement, SelectHiddenSelectProps>(
  function SelectHiddenSelect({ className, ...props }, ref) {
    const styles = useSelectStyles();
    return (
      <BaseSelectHiddenSelect
        {...props}
        ref={ref}
        className={mergeClassNames(styles.hiddenSelect, className)}
      />
    );
  },
);
SelectHiddenSelect.displayName = 'Select.HiddenSelect';

export function SelectPortal(props: SelectPortalProps) {
  return <BaseSelectPortal {...props} />;
}
SelectPortal.displayName = 'Select.Portal';

export const SelectContext = BaseSelectContext;
export const SelectItemContext = BaseSelectItemContext;

export const Select = {
  ClearTrigger: SelectClearTrigger,
  Content: SelectContent,
  Context: SelectContext,
  Control: SelectControl,
  HiddenSelect: SelectHiddenSelect,
  Indicator: SelectIndicator,
  Item: SelectItem,
  ItemContext: SelectItemContext,
  ItemGroup: SelectItemGroup,
  ItemGroupLabel: SelectItemGroupLabel,
  ItemIndicator: SelectItemIndicator,
  ItemText: SelectItemText,
  Label: SelectLabel,
  List: SelectList,
  Portal: SelectPortal,
  Positioner: SelectPositioner,
  Root: SelectRoot,
  RootProvider: SelectRootProvider,
  Trigger: SelectTrigger,
  ValueText: SelectValueText,
} as const;
