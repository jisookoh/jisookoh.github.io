import type {
  EditableAreaProps as ArkEditableAreaProps,
  EditableCancelTriggerProps as ArkEditableCancelTriggerProps,
  EditableContextProps as ArkEditableContextProps,
  EditableControlProps as ArkEditableControlProps,
  EditableEditTriggerProps as ArkEditableEditTriggerProps,
  EditableInputProps as ArkEditableInputProps,
  EditableLabelProps as ArkEditableLabelProps,
  EditablePreviewProps as ArkEditablePreviewProps,
  EditableRootProps as ArkEditableRootProps,
  EditableRootProviderProps as ArkEditableRootProviderProps,
  EditableSubmitTriggerProps as ArkEditableSubmitTriggerProps,
} from '@ark-ui/react/editable';

import type { StyledPrimitiveProps } from '../../internal';
import type { EditableVariants } from './editable.recipe';

export type EditableRootProps = StyledPrimitiveProps<ArkEditableRootProps, EditableVariants>;
export type EditableRootProviderProps = StyledPrimitiveProps<
  ArkEditableRootProviderProps,
  EditableVariants
>;
export type EditableLabelProps = StyledPrimitiveProps<ArkEditableLabelProps>;
export type EditableAreaProps = StyledPrimitiveProps<ArkEditableAreaProps>;
export type EditablePreviewProps = StyledPrimitiveProps<ArkEditablePreviewProps>;
export type EditableInputProps = StyledPrimitiveProps<ArkEditableInputProps>;
export type EditableControlProps = StyledPrimitiveProps<ArkEditableControlProps>;
export type EditableEditTriggerProps = StyledPrimitiveProps<ArkEditableEditTriggerProps>;
export type EditableSubmitTriggerProps = StyledPrimitiveProps<ArkEditableSubmitTriggerProps>;
export type EditableCancelTriggerProps = StyledPrimitiveProps<ArkEditableCancelTriggerProps>;
export type EditableContextProps = ArkEditableContextProps;
