import type {
  NumberInputContextProps as ArkNumberInputContextProps,
  NumberInputControlProps as ArkNumberInputControlProps,
  NumberInputDecrementTriggerProps as ArkNumberInputDecrementTriggerProps,
  NumberInputIncrementTriggerProps as ArkNumberInputIncrementTriggerProps,
  NumberInputInputProps as ArkNumberInputInputProps,
  NumberInputLabelProps as ArkNumberInputLabelProps,
  NumberInputRootProps as ArkNumberInputRootProps,
  NumberInputRootProviderProps as ArkNumberInputRootProviderProps,
  NumberInputScrubberProps as ArkNumberInputScrubberProps,
  NumberInputValueTextProps as ArkNumberInputValueTextProps,
} from '@ark-ui/react/number-input';

import type { StyledPrimitiveProps } from '../../internal';
import type { NumberInputVariants } from './number-input.recipe';

export type NumberInputRootProps = StyledPrimitiveProps<
  ArkNumberInputRootProps,
  NumberInputVariants
>;
export type NumberInputRootProviderProps = StyledPrimitiveProps<
  ArkNumberInputRootProviderProps,
  NumberInputVariants
>;
export type NumberInputLabelProps = StyledPrimitiveProps<ArkNumberInputLabelProps> & {
  required?: boolean | undefined;
};
export type NumberInputControlProps = StyledPrimitiveProps<ArkNumberInputControlProps>;
export type NumberInputInputProps = StyledPrimitiveProps<ArkNumberInputInputProps>;
export type NumberInputIncrementTriggerProps =
  StyledPrimitiveProps<ArkNumberInputIncrementTriggerProps>;
export type NumberInputDecrementTriggerProps =
  StyledPrimitiveProps<ArkNumberInputDecrementTriggerProps>;
export type NumberInputScrubberProps = StyledPrimitiveProps<ArkNumberInputScrubberProps>;
export type NumberInputValueTextProps = StyledPrimitiveProps<ArkNumberInputValueTextProps>;
export type NumberInputContextProps = ArkNumberInputContextProps;
