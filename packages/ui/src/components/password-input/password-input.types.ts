import type {
  PasswordInputContextProps as ArkPasswordInputContextProps,
  PasswordInputControlProps as ArkPasswordInputControlProps,
  PasswordInputIndicatorProps as ArkPasswordInputIndicatorProps,
  PasswordInputInputProps as ArkPasswordInputInputProps,
  PasswordInputLabelProps as ArkPasswordInputLabelProps,
  PasswordInputRootProps as ArkPasswordInputRootProps,
  PasswordInputRootProviderProps as ArkPasswordInputRootProviderProps,
  PasswordInputVisibilityTriggerProps as ArkPasswordInputVisibilityTriggerProps,
} from '@ark-ui/react/password-input';
import type { StyledPrimitiveProps } from '../../internal';
import type { PasswordInputVariants } from './password-input.recipe';
export type PasswordInputRootProps = StyledPrimitiveProps<
  ArkPasswordInputRootProps,
  PasswordInputVariants
>;
export type PasswordInputRootProviderProps = StyledPrimitiveProps<
  ArkPasswordInputRootProviderProps,
  PasswordInputVariants
>;
export type PasswordInputLabelProps = StyledPrimitiveProps<ArkPasswordInputLabelProps>;
export type PasswordInputControlProps = StyledPrimitiveProps<ArkPasswordInputControlProps>;
export type PasswordInputInputProps = StyledPrimitiveProps<ArkPasswordInputInputProps>;
export type PasswordInputVisibilityTriggerProps =
  StyledPrimitiveProps<ArkPasswordInputVisibilityTriggerProps>;
export type PasswordInputIndicatorProps = StyledPrimitiveProps<ArkPasswordInputIndicatorProps>;
export type PasswordInputContextProps = ArkPasswordInputContextProps;
