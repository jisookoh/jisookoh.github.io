import type {
  TagsInputClearTriggerProps as ArkTagsInputClearTriggerProps,
  TagsInputContextProps as ArkTagsInputContextProps,
  TagsInputControlProps as ArkTagsInputControlProps,
  TagsInputHiddenInputProps as ArkTagsInputHiddenInputProps,
  TagsInputInputProps as ArkTagsInputInputProps,
  TagsInputItemContextProps as ArkTagsInputItemContextProps,
  TagsInputItemDeleteTriggerProps as ArkTagsInputItemDeleteTriggerProps,
  TagsInputItemInputProps as ArkTagsInputItemInputProps,
  TagsInputItemPreviewProps as ArkTagsInputItemPreviewProps,
  TagsInputItemProps as ArkTagsInputItemProps,
  TagsInputItemTextProps as ArkTagsInputItemTextProps,
  TagsInputLabelProps as ArkTagsInputLabelProps,
  TagsInputRootProps as ArkTagsInputRootProps,
  TagsInputRootProviderProps as ArkTagsInputRootProviderProps,
} from '@ark-ui/react/tags-input';

import type { StyledPrimitiveProps } from '../../internal';
import type { TagsInputVariants } from './tags-input.recipe';

export type TagsInputRootProps = StyledPrimitiveProps<ArkTagsInputRootProps, TagsInputVariants>;
export type TagsInputRootProviderProps = StyledPrimitiveProps<
  ArkTagsInputRootProviderProps,
  TagsInputVariants
>;
export type TagsInputLabelProps = StyledPrimitiveProps<ArkTagsInputLabelProps>;
export type TagsInputControlProps = StyledPrimitiveProps<ArkTagsInputControlProps>;
export type TagsInputInputProps = StyledPrimitiveProps<ArkTagsInputInputProps>;
export type TagsInputHiddenInputProps = StyledPrimitiveProps<ArkTagsInputHiddenInputProps>;
export type TagsInputItemProps = StyledPrimitiveProps<ArkTagsInputItemProps>;
export type TagsInputItemPreviewProps = StyledPrimitiveProps<ArkTagsInputItemPreviewProps>;
export type TagsInputItemTextProps = StyledPrimitiveProps<ArkTagsInputItemTextProps>;
export type TagsInputItemInputProps = StyledPrimitiveProps<ArkTagsInputItemInputProps>;
export type TagsInputItemDeleteTriggerProps =
  StyledPrimitiveProps<ArkTagsInputItemDeleteTriggerProps>;
export type TagsInputClearTriggerProps = StyledPrimitiveProps<ArkTagsInputClearTriggerProps>;
export type TagsInputContextProps = ArkTagsInputContextProps;
export type TagsInputItemContextProps = ArkTagsInputItemContextProps;
