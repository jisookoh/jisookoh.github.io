import type {
  CheckboxContextProps as ArkCheckboxContextProps,
  CheckboxControlProps as ArkCheckboxControlProps,
  CheckboxGroupProps as ArkCheckboxGroupProps,
  CheckboxGroupProviderProps as ArkCheckboxGroupProviderProps,
  CheckboxHiddenInputProps as ArkCheckboxHiddenInputProps,
  CheckboxIndicatorProps as ArkCheckboxIndicatorProps,
  CheckboxLabelProps as ArkCheckboxLabelProps,
  CheckboxRootProps as ArkCheckboxRootProps,
  CheckboxRootProviderProps as ArkCheckboxRootProviderProps,
} from '@ark-ui/react/checkbox';
import type { StyledPrimitiveProps } from '../../internal';
import type { CheckboxVariants } from './checkbox.recipe';
export type CheckboxRootProps = StyledPrimitiveProps<ArkCheckboxRootProps, CheckboxVariants>;
export type CheckboxRootProviderProps = StyledPrimitiveProps<
  ArkCheckboxRootProviderProps,
  CheckboxVariants
>;
export type CheckboxGroupProps = StyledPrimitiveProps<ArkCheckboxGroupProps, CheckboxVariants>;
export type CheckboxGroupProviderProps = StyledPrimitiveProps<
  ArkCheckboxGroupProviderProps,
  CheckboxVariants
>;
export type CheckboxLabelProps = StyledPrimitiveProps<ArkCheckboxLabelProps>;
export type CheckboxControlProps = StyledPrimitiveProps<ArkCheckboxControlProps>;
export type CheckboxIndicatorProps = StyledPrimitiveProps<ArkCheckboxIndicatorProps>;
export type CheckboxHiddenInputProps = StyledPrimitiveProps<ArkCheckboxHiddenInputProps>;
export type CheckboxContextProps = ArkCheckboxContextProps;
