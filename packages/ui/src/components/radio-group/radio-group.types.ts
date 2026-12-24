import type {
  RadioGroupContextProps as ArkRadioGroupContextProps,
  RadioGroupIndicatorProps as ArkRadioGroupIndicatorProps,
  RadioGroupItemContextProps as ArkRadioGroupItemContextProps,
  RadioGroupItemControlProps as ArkRadioGroupItemControlProps,
  RadioGroupItemHiddenInputProps as ArkRadioGroupItemHiddenInputProps,
  RadioGroupItemProps as ArkRadioGroupItemProps,
  RadioGroupItemTextProps as ArkRadioGroupItemTextProps,
  RadioGroupLabelProps as ArkRadioGroupLabelProps,
  RadioGroupRootProps as ArkRadioGroupRootProps,
  RadioGroupRootProviderProps as ArkRadioGroupRootProviderProps,
} from '@ark-ui/react/radio-group';
import type { StyledPrimitiveProps } from '../../internal';
import type { RadioGroupVariants } from './radio-group.recipe';
export type RadioGroupRootProps = StyledPrimitiveProps<ArkRadioGroupRootProps, RadioGroupVariants>;
export type RadioGroupRootProviderProps = StyledPrimitiveProps<
  ArkRadioGroupRootProviderProps,
  RadioGroupVariants
>;
export type RadioGroupLabelProps = StyledPrimitiveProps<ArkRadioGroupLabelProps>;
export type RadioGroupItemProps = StyledPrimitiveProps<ArkRadioGroupItemProps>;
export type RadioGroupItemControlProps = StyledPrimitiveProps<ArkRadioGroupItemControlProps>;
export type RadioGroupItemTextProps = StyledPrimitiveProps<ArkRadioGroupItemTextProps>;
export type RadioGroupItemHiddenInputProps =
  StyledPrimitiveProps<ArkRadioGroupItemHiddenInputProps>;
export type RadioGroupIndicatorProps = StyledPrimitiveProps<ArkRadioGroupIndicatorProps>;
export type RadioGroupContextProps = ArkRadioGroupContextProps;
export type RadioGroupItemContextProps = ArkRadioGroupItemContextProps;
