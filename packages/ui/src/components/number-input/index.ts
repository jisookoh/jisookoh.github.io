'use client';

export {
  NumberInput,
  NumberInputContext,
  NumberInputControl,
  NumberInputDecrementTrigger,
  NumberInputIncrementTrigger,
  NumberInputInput,
  NumberInputLabel,
  NumberInputRoot,
  NumberInputRootProvider,
  NumberInputScrubber,
  NumberInputValueText,
} from './number-input';
export { useNumberInput, useNumberInputContext } from './base-number-input';
export { numberInputRecipe } from './number-input.recipe';
export type { NumberInputVariants } from './number-input.recipe';
export type {
  NumberInputContextProps,
  NumberInputControlProps,
  NumberInputDecrementTriggerProps,
  NumberInputIncrementTriggerProps,
  NumberInputInputProps,
  NumberInputLabelProps,
  NumberInputRootProps,
  NumberInputRootProviderProps,
  NumberInputScrubberProps,
  NumberInputValueTextProps,
} from './number-input.types';
export type {
  NumberInputFocusChangeDetails,
  NumberInputValueChangeDetails,
  NumberInputValueInvalidDetails,
  UseNumberInputContext,
  UseNumberInputProps,
  UseNumberInputReturn,
} from '@ark-ui/react/number-input';
