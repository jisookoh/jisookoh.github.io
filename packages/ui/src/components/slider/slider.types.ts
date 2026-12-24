import type {
  SliderContextProps as ArkSliderContextProps,
  SliderControlProps as ArkSliderControlProps,
  SliderDraggingIndicatorProps as ArkSliderDraggingIndicatorProps,
  SliderHiddenInputProps as ArkSliderHiddenInputProps,
  SliderLabelProps as ArkSliderLabelProps,
  SliderMarkerGroupProps as ArkSliderMarkerGroupProps,
  SliderMarkerProps as ArkSliderMarkerProps,
  SliderRangeProps as ArkSliderRangeProps,
  SliderRootProps as ArkSliderRootProps,
  SliderRootProviderProps as ArkSliderRootProviderProps,
  SliderThumbProps as ArkSliderThumbProps,
  SliderTrackProps as ArkSliderTrackProps,
  SliderValueTextProps as ArkSliderValueTextProps,
} from '@ark-ui/react/slider';

import type { StyledPrimitiveProps } from '../../internal';
import type { SliderVariants } from './slider.recipe';

export type SliderRootProps = StyledPrimitiveProps<ArkSliderRootProps, SliderVariants>;
export type SliderRootProviderProps = StyledPrimitiveProps<
  ArkSliderRootProviderProps,
  SliderVariants
>;
export type SliderLabelProps = StyledPrimitiveProps<ArkSliderLabelProps>;
export type SliderControlProps = StyledPrimitiveProps<ArkSliderControlProps>;
export type SliderTrackProps = StyledPrimitiveProps<ArkSliderTrackProps>;
export type SliderRangeProps = StyledPrimitiveProps<ArkSliderRangeProps>;
export type SliderThumbProps = StyledPrimitiveProps<ArkSliderThumbProps>;
export type SliderHiddenInputProps = StyledPrimitiveProps<ArkSliderHiddenInputProps>;
export type SliderMarkerGroupProps = StyledPrimitiveProps<ArkSliderMarkerGroupProps>;
export type SliderMarkerProps = StyledPrimitiveProps<ArkSliderMarkerProps>;
export type SliderValueTextProps = StyledPrimitiveProps<ArkSliderValueTextProps>;
export type SliderDraggingIndicatorProps = StyledPrimitiveProps<ArkSliderDraggingIndicatorProps>;
export type SliderContextProps = ArkSliderContextProps;
