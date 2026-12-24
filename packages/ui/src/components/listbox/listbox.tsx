'use client';

import type { CollectionItem } from '@ark-ui/react/listbox';
import { forwardRef } from 'react';
import type { Ref } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseListboxContent,
  BaseListboxContext,
  BaseListboxEmpty,
  BaseListboxInput,
  BaseListboxItem,
  BaseListboxItemContext,
  BaseListboxItemGroup,
  BaseListboxItemGroupLabel,
  BaseListboxItemIndicator,
  BaseListboxItemText,
  BaseListboxLabel,
  BaseListboxRoot,
  BaseListboxRootProvider,
  BaseListboxValueText,
} from './base-listbox';
import { ListboxStyleProvider, useListboxStyles } from './listbox.context';
import { listboxRecipe } from './listbox.recipe';
import type {
  ListboxContentProps,
  ListboxEmptyProps,
  ListboxInputProps,
  ListboxItemGroupLabelProps,
  ListboxItemGroupProps,
  ListboxItemIndicatorProps,
  ListboxItemProps,
  ListboxItemTextProps,
  ListboxLabelProps,
  ListboxRootComponent,
  ListboxRootProps,
  ListboxRootProviderComponent,
  ListboxRootProviderProps,
  ListboxValueTextProps,
} from './listbox.types';

export const ListboxRoot = (<T extends CollectionItem>({
  className,
  size,
  variant,
  ref,
  ...props
}: ListboxRootProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = listboxRecipe({ size, variant });
  return (
    <ListboxStyleProvider value={styles}>
      <BaseListboxRoot {...props} ref={ref} className={mergeClassNames(styles.root, className)} />
    </ListboxStyleProvider>
  );
}) as ListboxRootComponent;
ListboxRoot.displayName = 'Listbox.Root';

export const ListboxRootProvider = (<T extends CollectionItem>({
  className,
  size,
  variant,
  ref,
  ...props
}: ListboxRootProviderProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = listboxRecipe({ size, variant });
  return (
    <ListboxStyleProvider value={styles}>
      <BaseListboxRootProvider
        {...props}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </ListboxStyleProvider>
  );
}) as ListboxRootProviderComponent;
ListboxRootProvider.displayName = 'Listbox.RootProvider';

export const ListboxLabel = forwardRef<HTMLSpanElement, ListboxLabelProps>(function ListboxLabel(
  { className, ...props },
  ref,
) {
  const styles = useListboxStyles();
  return (
    <BaseListboxLabel {...props} ref={ref} className={mergeClassNames(styles.label, className)} />
  );
});
ListboxLabel.displayName = 'Listbox.Label';

export const ListboxInput = forwardRef<HTMLInputElement, ListboxInputProps>(function ListboxInput(
  { className, ...props },
  ref,
) {
  const styles = useListboxStyles();
  return (
    <BaseListboxInput {...props} ref={ref} className={mergeClassNames(styles.input, className)} />
  );
});
ListboxInput.displayName = 'Listbox.Input';

export const ListboxContent = forwardRef<HTMLDivElement, ListboxContentProps>(
  function ListboxContent({ className, ...props }, ref) {
    const styles = useListboxStyles();
    return (
      <BaseListboxContent
        {...props}
        ref={ref}
        className={mergeClassNames(styles.content, className)}
      />
    );
  },
);
ListboxContent.displayName = 'Listbox.Content';

export const ListboxValueText = forwardRef<HTMLSpanElement, ListboxValueTextProps>(
  function ListboxValueText({ className, ...props }, ref) {
    const styles = useListboxStyles();
    return (
      <BaseListboxValueText
        {...props}
        ref={ref}
        className={mergeClassNames(styles.valueText, className)}
      />
    );
  },
);
ListboxValueText.displayName = 'Listbox.ValueText';

export const ListboxItemGroup = forwardRef<HTMLDivElement, ListboxItemGroupProps>(
  function ListboxItemGroup({ className, ...props }, ref) {
    const styles = useListboxStyles();
    return (
      <BaseListboxItemGroup
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemGroup, className)}
      />
    );
  },
);
ListboxItemGroup.displayName = 'Listbox.ItemGroup';

export const ListboxItemGroupLabel = forwardRef<HTMLDivElement, ListboxItemGroupLabelProps>(
  function ListboxItemGroupLabel({ className, ...props }, ref) {
    const styles = useListboxStyles();
    return (
      <BaseListboxItemGroupLabel
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemGroupLabel, className)}
      />
    );
  },
);
ListboxItemGroupLabel.displayName = 'Listbox.ItemGroupLabel';

export const ListboxItem = forwardRef<HTMLDivElement, ListboxItemProps>(function ListboxItem(
  { className, ...props },
  ref,
) {
  const styles = useListboxStyles();
  return (
    <BaseListboxItem {...props} ref={ref} className={mergeClassNames(styles.item, className)} />
  );
});
ListboxItem.displayName = 'Listbox.Item';

export const ListboxItemText = forwardRef<HTMLDivElement, ListboxItemTextProps>(
  function ListboxItemText({ className, ...props }, ref) {
    const styles = useListboxStyles();
    return (
      <BaseListboxItemText
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemText, className)}
      />
    );
  },
);
ListboxItemText.displayName = 'Listbox.ItemText';

export const ListboxItemIndicator = forwardRef<HTMLDivElement, ListboxItemIndicatorProps>(
  function ListboxItemIndicator({ className, ...props }, ref) {
    const styles = useListboxStyles();
    return (
      <BaseListboxItemIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemIndicator, className)}
      />
    );
  },
);
ListboxItemIndicator.displayName = 'Listbox.ItemIndicator';

export const ListboxEmpty = forwardRef<HTMLDivElement, ListboxEmptyProps>(function ListboxEmpty(
  { className, ...props },
  ref,
) {
  const styles = useListboxStyles();
  return (
    <BaseListboxEmpty {...props} ref={ref} className={mergeClassNames(styles.empty, className)} />
  );
});
ListboxEmpty.displayName = 'Listbox.Empty';

export const ListboxContext = BaseListboxContext;
export const ListboxItemContext = BaseListboxItemContext;

export const Listbox = {
  Content: ListboxContent,
  Context: ListboxContext,
  Empty: ListboxEmpty,
  Input: ListboxInput,
  Item: ListboxItem,
  ItemContext: ListboxItemContext,
  ItemGroup: ListboxItemGroup,
  ItemGroupLabel: ListboxItemGroupLabel,
  ItemIndicator: ListboxItemIndicator,
  ItemText: ListboxItemText,
  Label: ListboxLabel,
  Root: ListboxRoot,
  RootProvider: ListboxRootProvider,
  ValueText: ListboxValueText,
} as const;
