import type {
  FieldContextProps as ArkFieldContextProps,
  FieldErrorTextProps as ArkFieldErrorTextProps,
  FieldHelperTextProps as ArkFieldHelperTextProps,
  FieldInputProps as ArkFieldInputProps,
  FieldItemProps as ArkFieldItemProps,
  FieldLabelProps as ArkFieldLabelProps,
  FieldRequiredIndicatorProps as ArkFieldRequiredIndicatorProps,
  FieldRootProps as ArkFieldRootProps,
  FieldRootProviderProps as ArkFieldRootProviderProps,
  FieldSelectProps as ArkFieldSelectProps,
  FieldTextareaProps as ArkFieldTextareaProps,
} from '@ark-ui/react/field';
import type { StyledPrimitiveProps } from '../../internal';
import type { FieldVariants } from './field.recipe';
export type FieldRootProps = StyledPrimitiveProps<ArkFieldRootProps, FieldVariants>;
export type FieldRootProviderProps = StyledPrimitiveProps<ArkFieldRootProviderProps, FieldVariants>;
export type FieldItemProps = ArkFieldItemProps;
export type FieldLabelProps = StyledPrimitiveProps<ArkFieldLabelProps> & {
  required?: boolean | undefined;
};
export type FieldRequiredIndicatorProps = StyledPrimitiveProps<ArkFieldRequiredIndicatorProps>;
export type FieldInputProps = StyledPrimitiveProps<ArkFieldInputProps>;
export type FieldTextareaProps = StyledPrimitiveProps<ArkFieldTextareaProps>;
export type FieldSelectProps = StyledPrimitiveProps<ArkFieldSelectProps>;
export type FieldHelperTextProps = StyledPrimitiveProps<ArkFieldHelperTextProps>;
export type FieldErrorTextProps = StyledPrimitiveProps<ArkFieldErrorTextProps>;
export type FieldContextProps = ArkFieldContextProps;
