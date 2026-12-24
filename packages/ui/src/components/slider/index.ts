'use client';

export {
  Slider,
  SliderContext,
  SliderControl,
  SliderDraggingIndicator,
  SliderHiddenInput,
  SliderLabel,
  SliderMarker,
  SliderMarkerGroup,
  SliderRange,
  SliderRoot,
  SliderRootProvider,
  SliderThumb,
  SliderTrack,
  SliderValueText,
} from './slider';
export { useSlider, useSliderContext } from './base-slider';
export { sliderRecipe } from './slider.recipe';
export type { SliderVariants } from './slider.recipe';
export type {
  SliderContextProps,
  SliderControlProps,
  SliderDraggingIndicatorProps,
  SliderHiddenInputProps,
  SliderLabelProps,
  SliderMarkerGroupProps,
  SliderMarkerProps,
  SliderRangeProps,
  SliderRootProps,
  SliderRootProviderProps,
  SliderThumbProps,
  SliderTrackProps,
  SliderValueTextProps,
} from './slider.types';
export type {
  SliderFocusChangeDetails,
  SliderValueChangeDetails,
  UseSliderContext,
  UseSliderProps,
  UseSliderReturn,
} from '@ark-ui/react/slider';
