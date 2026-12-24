'use client';

import type { CollectionItem } from '@ark-ui/react/combobox';
import { forwardRef } from 'react';
import type { Ref } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseComboboxClearTrigger,
  BaseComboboxContent,
  BaseComboboxContext,
  BaseComboboxControl,
  BaseComboboxEmpty,
  BaseComboboxInput,
  BaseComboboxItem,
  BaseComboboxItemContext,
  BaseComboboxItemGroup,
  BaseComboboxItemGroupLabel,
  BaseComboboxItemIndicator,
  BaseComboboxItemText,
  BaseComboboxLabel,
  BaseComboboxList,
  BaseComboboxPortal,
  BaseComboboxPositioner,
  BaseComboboxRoot,
  BaseComboboxRootProvider,
  BaseComboboxTrigger,
} from './base-combobox';
import { ComboboxStyleProvider, useComboboxStyles } from './combobox.context';
import { comboboxRecipe } from './combobox.recipe';
import type {
  ComboboxClearTriggerProps,
  ComboboxContentProps,
  ComboboxControlProps,
  ComboboxEmptyProps,
  ComboboxInputProps,
  ComboboxItemGroupLabelProps,
  ComboboxItemGroupProps,
  ComboboxItemIndicatorProps,
  ComboboxItemProps,
  ComboboxItemTextProps,
  ComboboxLabelProps,
  ComboboxListProps,
  ComboboxPortalProps,
  ComboboxPositionerProps,
  ComboboxRootComponent,
  ComboboxRootProps,
  ComboboxRootProviderComponent,
  ComboboxRootProviderProps,
  ComboboxTriggerProps,
} from './combobox.types';

export const ComboboxRoot = (<T extends CollectionItem>({
  className,
  size,
  variant,
  ref,
  ...props
}: ComboboxRootProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = comboboxRecipe({ size, variant });
  return (
    <ComboboxStyleProvider value={styles}>
      <BaseComboboxRoot {...props} ref={ref} className={mergeClassNames(styles.root, className)} />
    </ComboboxStyleProvider>
  );
}) as ComboboxRootComponent;
ComboboxRoot.displayName = 'Combobox.Root';

export const ComboboxRootProvider = (<T extends CollectionItem>({
  className,
  size,
  variant,
  ref,
  ...props
}: ComboboxRootProviderProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = comboboxRecipe({ size, variant });
  return (
    <ComboboxStyleProvider value={styles}>
      <BaseComboboxRootProvider
        {...props}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </ComboboxStyleProvider>
  );
}) as ComboboxRootProviderComponent;
ComboboxRootProvider.displayName = 'Combobox.RootProvider';

export const ComboboxLabel = forwardRef<HTMLLabelElement, ComboboxLabelProps>(
  function ComboboxLabel({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxLabel
        {...props}
        ref={ref}
        className={mergeClassNames(styles.label, className)}
      />
    );
  },
);
ComboboxLabel.displayName = 'Combobox.Label';

export const ComboboxControl = forwardRef<HTMLDivElement, ComboboxControlProps>(
  function ComboboxControl({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxControl
        {...props}
        ref={ref}
        className={mergeClassNames(styles.control, className)}
      />
    );
  },
);
ComboboxControl.displayName = 'Combobox.Control';

export const ComboboxInput = forwardRef<HTMLInputElement, ComboboxInputProps>(
  function ComboboxInput({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxInput
        {...props}
        ref={ref}
        className={mergeClassNames(styles.input, className)}
      />
    );
  },
);
ComboboxInput.displayName = 'Combobox.Input';

export const ComboboxTrigger = forwardRef<HTMLButtonElement, ComboboxTriggerProps>(
  function ComboboxTrigger({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.trigger, className)}
      />
    );
  },
);
ComboboxTrigger.displayName = 'Combobox.Trigger';

export const ComboboxClearTrigger = forwardRef<HTMLButtonElement, ComboboxClearTriggerProps>(
  function ComboboxClearTrigger({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxClearTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.clearTrigger, className)}
      />
    );
  },
);
ComboboxClearTrigger.displayName = 'Combobox.ClearTrigger';

export const ComboboxPositioner = forwardRef<HTMLDivElement, ComboboxPositionerProps>(
  function ComboboxPositioner({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxPositioner
        {...props}
        ref={ref}
        className={mergeClassNames(styles.positioner, className)}
      />
    );
  },
);
ComboboxPositioner.displayName = 'Combobox.Positioner';

export const ComboboxContent = forwardRef<HTMLDivElement, ComboboxContentProps>(
  function ComboboxContent({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxContent
        {...props}
        ref={ref}
        className={mergeClassNames(styles.content, className)}
      />
    );
  },
);
ComboboxContent.displayName = 'Combobox.Content';

export const ComboboxList = forwardRef<HTMLDivElement, ComboboxListProps>(function ComboboxList(
  { className, ...props },
  ref,
) {
  const styles = useComboboxStyles();
  return (
    <BaseComboboxList {...props} ref={ref} className={mergeClassNames(styles.list, className)} />
  );
});
ComboboxList.displayName = 'Combobox.List';

export const ComboboxItemGroup = forwardRef<HTMLDivElement, ComboboxItemGroupProps>(
  function ComboboxItemGroup({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxItemGroup
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemGroup, className)}
      />
    );
  },
);
ComboboxItemGroup.displayName = 'Combobox.ItemGroup';

export const ComboboxItemGroupLabel = forwardRef<HTMLDivElement, ComboboxItemGroupLabelProps>(
  function ComboboxItemGroupLabel({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxItemGroupLabel
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemGroupLabel, className)}
      />
    );
  },
);
ComboboxItemGroupLabel.displayName = 'Combobox.ItemGroupLabel';

export const ComboboxItem = forwardRef<HTMLDivElement, ComboboxItemProps>(function ComboboxItem(
  { className, ...props },
  ref,
) {
  const styles = useComboboxStyles();
  return (
    <BaseComboboxItem {...props} ref={ref} className={mergeClassNames(styles.item, className)} />
  );
});
ComboboxItem.displayName = 'Combobox.Item';

export const ComboboxItemText = forwardRef<HTMLDivElement, ComboboxItemTextProps>(
  function ComboboxItemText({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxItemText
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemText, className)}
      />
    );
  },
);
ComboboxItemText.displayName = 'Combobox.ItemText';

export const ComboboxItemIndicator = forwardRef<HTMLDivElement, ComboboxItemIndicatorProps>(
  function ComboboxItemIndicator({ className, ...props }, ref) {
    const styles = useComboboxStyles();
    return (
      <BaseComboboxItemIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemIndicator, className)}
      />
    );
  },
);
ComboboxItemIndicator.displayName = 'Combobox.ItemIndicator';

export const ComboboxEmpty = forwardRef<HTMLDivElement, ComboboxEmptyProps>(function ComboboxEmpty(
  { className, ...props },
  ref,
) {
  const styles = useComboboxStyles();
  return (
    <BaseComboboxEmpty {...props} ref={ref} className={mergeClassNames(styles.empty, className)} />
  );
});
ComboboxEmpty.displayName = 'Combobox.Empty';

export function ComboboxPortal(props: ComboboxPortalProps) {
  return <BaseComboboxPortal {...props} />;
}
ComboboxPortal.displayName = 'Combobox.Portal';

export const ComboboxContext = BaseComboboxContext;
export const ComboboxItemContext = BaseComboboxItemContext;

export const Combobox = {
  ClearTrigger: ComboboxClearTrigger,
  Content: ComboboxContent,
  Context: ComboboxContext,
  Control: ComboboxControl,
  Empty: ComboboxEmpty,
  Input: ComboboxInput,
  Item: ComboboxItem,
  ItemContext: ComboboxItemContext,
  ItemGroup: ComboboxItemGroup,
  ItemGroupLabel: ComboboxItemGroupLabel,
  ItemIndicator: ComboboxItemIndicator,
  ItemText: ComboboxItemText,
  Label: ComboboxLabel,
  List: ComboboxList,
  Portal: ComboboxPortal,
  Positioner: ComboboxPositioner,
  Root: ComboboxRoot,
  RootProvider: ComboboxRootProvider,
  Trigger: ComboboxTrigger,
} as const;
