'use client';

export {
  TagsInput,
  TagsInputClearTrigger,
  TagsInputContext,
  TagsInputControl,
  TagsInputHiddenInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputItemContext,
  TagsInputItemDeleteTrigger,
  TagsInputItemInput,
  TagsInputItemPreview,
  TagsInputItemText,
  TagsInputLabel,
  TagsInputRoot,
  TagsInputRootProvider,
} from './tags-input';
export { useTagsInput, useTagsInputContext, useTagsInputItemContext } from './base-tags-input';
export { tagsInputRecipe } from './tags-input.recipe';
export type { TagsInputVariants } from './tags-input.recipe';
export type {
  TagsInputClearTriggerProps,
  TagsInputContextProps,
  TagsInputControlProps,
  TagsInputHiddenInputProps,
  TagsInputInputProps,
  TagsInputItemContextProps,
  TagsInputItemDeleteTriggerProps,
  TagsInputItemInputProps,
  TagsInputItemPreviewProps,
  TagsInputItemProps,
  TagsInputItemTextProps,
  TagsInputLabelProps,
  TagsInputRootProps,
  TagsInputRootProviderProps,
} from './tags-input.types';
export type {
  TagsInputFocusOutsideEvent,
  TagsInputHighlightChangeDetails,
  TagsInputInputValueChangeDetails,
  TagsInputInteractOutsideEvent,
  TagsInputPointerDownOutsideEvent,
  TagsInputValidityChangeDetails,
  TagsInputValueChangeDetails,
  UseTagsInputContext,
  UseTagsInputItemContext,
  UseTagsInputProps,
  UseTagsInputReturn,
} from '@ark-ui/react/tags-input';
