import type {
  AngleSliderContextProps as ArkAngleSliderContextProps,
  AngleSliderControlProps as ArkAngleSliderControlProps,
  AngleSliderHiddenInputProps as ArkAngleSliderHiddenInputProps,
  AngleSliderLabelProps as ArkAngleSliderLabelProps,
  AngleSliderMarkerGroupProps as ArkAngleSliderMarkerGroupProps,
  AngleSliderMarkerProps as ArkAngleSliderMarkerProps,
  AngleSliderRootProps as ArkAngleSliderRootProps,
  AngleSliderRootProviderProps as ArkAngleSliderRootProviderProps,
  AngleSliderThumbProps as ArkAngleSliderThumbProps,
  AngleSliderValueTextProps as ArkAngleSliderValueTextProps,
} from '@ark-ui/react/angle-slider';

import type { StyledPrimitiveProps } from '../../internal';
import type { AngleSliderVariants } from './angle-slider.recipe';

export type AngleSliderRootProps = StyledPrimitiveProps<
  ArkAngleSliderRootProps,
  AngleSliderVariants
>;
export type AngleSliderRootProviderProps = StyledPrimitiveProps<
  ArkAngleSliderRootProviderProps,
  AngleSliderVariants
>;
export type AngleSliderLabelProps = StyledPrimitiveProps<ArkAngleSliderLabelProps>;
export type AngleSliderControlProps = StyledPrimitiveProps<ArkAngleSliderControlProps>;
export type AngleSliderThumbProps = StyledPrimitiveProps<ArkAngleSliderThumbProps>;
export type AngleSliderMarkerGroupProps = StyledPrimitiveProps<ArkAngleSliderMarkerGroupProps>;
export type AngleSliderMarkerProps = StyledPrimitiveProps<ArkAngleSliderMarkerProps>;
export type AngleSliderValueTextProps = StyledPrimitiveProps<ArkAngleSliderValueTextProps>;
export type AngleSliderHiddenInputProps = StyledPrimitiveProps<ArkAngleSliderHiddenInputProps>;
export type AngleSliderContextProps = ArkAngleSliderContextProps;
