import type {
  PinInputContextProps as ArkPinInputContextProps,
  PinInputControlProps as ArkPinInputControlProps,
  PinInputHiddenInputProps as ArkPinInputHiddenInputProps,
  PinInputInputProps as ArkPinInputInputProps,
  PinInputLabelProps as ArkPinInputLabelProps,
  PinInputRootProps as ArkPinInputRootProps,
  PinInputRootProviderProps as ArkPinInputRootProviderProps,
} from '@ark-ui/react/pin-input';

import type { StyledPrimitiveProps } from '../../internal';
import type { PinInputVariants } from './pin-input.recipe';

export type PinInputRootProps = StyledPrimitiveProps<ArkPinInputRootProps, PinInputVariants>;
export type PinInputRootProviderProps = StyledPrimitiveProps<
  ArkPinInputRootProviderProps,
  PinInputVariants
>;
export type PinInputLabelProps = StyledPrimitiveProps<ArkPinInputLabelProps> & {
  required?: boolean | undefined;
};
export type PinInputControlProps = StyledPrimitiveProps<ArkPinInputControlProps>;
export type PinInputInputProps = StyledPrimitiveProps<ArkPinInputInputProps>;
export type PinInputHiddenInputProps = StyledPrimitiveProps<ArkPinInputHiddenInputProps>;
export type PinInputContextProps = ArkPinInputContextProps;
