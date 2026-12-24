'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseTagsInputClearTrigger,
  BaseTagsInputContext,
  BaseTagsInputControl,
  BaseTagsInputHiddenInput,
  BaseTagsInputInput,
  BaseTagsInputItem,
  BaseTagsInputItemContext,
  BaseTagsInputItemDeleteTrigger,
  BaseTagsInputItemInput,
  BaseTagsInputItemPreview,
  BaseTagsInputItemText,
  BaseTagsInputLabel,
  BaseTagsInputRoot,
  BaseTagsInputRootProvider,
} from './base-tags-input';
import { TagsInputStyleProvider, useTagsInputStyles } from './tags-input.context';
import { tagsInputRecipe } from './tags-input.recipe';
import type {
  TagsInputClearTriggerProps,
  TagsInputControlProps,
  TagsInputHiddenInputProps,
  TagsInputInputProps,
  TagsInputItemDeleteTriggerProps,
  TagsInputItemInputProps,
  TagsInputItemPreviewProps,
  TagsInputItemProps,
  TagsInputItemTextProps,
  TagsInputLabelProps,
  TagsInputRootProps,
  TagsInputRootProviderProps,
} from './tags-input.types';

export const TagsInputRoot = forwardRef<HTMLDivElement, TagsInputRootProps>(function TagsInputRoot(
  { className, size, variant, ...props },
  ref,
) {
  const styles = tagsInputRecipe({ size, variant });
  return (
    <TagsInputStyleProvider value={styles}>
      <BaseTagsInputRoot {...props} ref={ref} className={mergeClassNames(styles.root, className)} />
    </TagsInputStyleProvider>
  );
});
TagsInputRoot.displayName = 'TagsInput.Root';

export const TagsInputRootProvider = forwardRef<HTMLDivElement, TagsInputRootProviderProps>(
  function TagsInputRootProvider({ className, size, variant, ...props }, ref) {
    const styles = tagsInputRecipe({ size, variant });
    return (
      <TagsInputStyleProvider value={styles}>
        <BaseTagsInputRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </TagsInputStyleProvider>
    );
  },
);
TagsInputRootProvider.displayName = 'TagsInput.RootProvider';

export const TagsInputLabel = forwardRef<HTMLLabelElement, TagsInputLabelProps>(
  function TagsInputLabel({ className, ...props }, ref) {
    const styles = useTagsInputStyles();
    return (
      <BaseTagsInputLabel
        {...props}
        ref={ref}
        className={mergeClassNames(styles.label, className)}
      />
    );
  },
);
TagsInputLabel.displayName = 'TagsInput.Label';

export const TagsInputControl = forwardRef<HTMLDivElement, TagsInputControlProps>(
  function TagsInputControl({ className, ...props }, ref) {
    const styles = useTagsInputStyles();
    return (
      <BaseTagsInputControl
        {...props}
        ref={ref}
        className={mergeClassNames(styles.control, className)}
      />
    );
  },
);
TagsInputControl.displayName = 'TagsInput.Control';

export const TagsInputInput = forwardRef<HTMLInputElement, TagsInputInputProps>(
  function TagsInputInput({ className, ...props }, ref) {
    const styles = useTagsInputStyles();
    return (
      <BaseTagsInputInput
        {...props}
        ref={ref}
        className={mergeClassNames(styles.input, className)}
      />
    );
  },
);
TagsInputInput.displayName = 'TagsInput.Input';

export const TagsInputHiddenInput = forwardRef<HTMLInputElement, TagsInputHiddenInputProps>(
  function TagsInputHiddenInput({ className, ...props }, ref) {
    const styles = useTagsInputStyles();
    return (
      <BaseTagsInputHiddenInput
        {...props}
        ref={ref}
        className={mergeClassNames(styles.hiddenInput, className)}
      />
    );
  },
);
TagsInputHiddenInput.displayName = 'TagsInput.HiddenInput';

export const TagsInputItem = forwardRef<HTMLDivElement, TagsInputItemProps>(function TagsInputItem(
  { className, ...props },
  ref,
) {
  const styles = useTagsInputStyles();
  return (
    <BaseTagsInputItem {...props} ref={ref} className={mergeClassNames(styles.item, className)} />
  );
});
TagsInputItem.displayName = 'TagsInput.Item';

export const TagsInputItemPreview = forwardRef<HTMLDivElement, TagsInputItemPreviewProps>(
  function TagsInputItemPreview({ className, ...props }, ref) {
    const styles = useTagsInputStyles();
    return (
      <BaseTagsInputItemPreview
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemPreview, className)}
      />
    );
  },
);
TagsInputItemPreview.displayName = 'TagsInput.ItemPreview';

export const TagsInputItemText = forwardRef<HTMLSpanElement, TagsInputItemTextProps>(
  function TagsInputItemText({ className, ...props }, ref) {
    const styles = useTagsInputStyles();
    return (
      <BaseTagsInputItemText
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemText, className)}
      />
    );
  },
);
TagsInputItemText.displayName = 'TagsInput.ItemText';

export const TagsInputItemInput = forwardRef<HTMLInputElement, TagsInputItemInputProps>(
  function TagsInputItemInput({ className, ...props }, ref) {
    const styles = useTagsInputStyles();
    return (
      <BaseTagsInputItemInput
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemInput, className)}
      />
    );
  },
);
TagsInputItemInput.displayName = 'TagsInput.ItemInput';

export const TagsInputItemDeleteTrigger = forwardRef<
  HTMLButtonElement,
  TagsInputItemDeleteTriggerProps
>(function TagsInputItemDeleteTrigger({ className, ...props }, ref) {
  const styles = useTagsInputStyles();
  return (
    <BaseTagsInputItemDeleteTrigger
      {...props}
      ref={ref}
      className={mergeClassNames(styles.itemDeleteTrigger, className)}
    />
  );
});
TagsInputItemDeleteTrigger.displayName = 'TagsInput.ItemDeleteTrigger';

export const TagsInputClearTrigger = forwardRef<HTMLButtonElement, TagsInputClearTriggerProps>(
  function TagsInputClearTrigger({ className, ...props }, ref) {
    const styles = useTagsInputStyles();
    return (
      <BaseTagsInputClearTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.clearTrigger, className)}
      />
    );
  },
);
TagsInputClearTrigger.displayName = 'TagsInput.ClearTrigger';

export const TagsInputContext = BaseTagsInputContext;
export const TagsInputItemContext = BaseTagsInputItemContext;

export const TagsInput = {
  ClearTrigger: TagsInputClearTrigger,
  Context: TagsInputContext,
  Control: TagsInputControl,
  HiddenInput: TagsInputHiddenInput,
  Input: TagsInputInput,
  Item: TagsInputItem,
  ItemContext: TagsInputItemContext,
  ItemDeleteTrigger: TagsInputItemDeleteTrigger,
  ItemInput: TagsInputItemInput,
  ItemPreview: TagsInputItemPreview,
  ItemText: TagsInputItemText,
  Label: TagsInputLabel,
  Root: TagsInputRoot,
  RootProvider: TagsInputRootProvider,
} as const;
