'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseSliderContext,
  BaseSliderControl,
  BaseSliderDraggingIndicator,
  BaseSliderHiddenInput,
  BaseSliderLabel,
  BaseSliderMarker,
  BaseSliderMarkerGroup,
  BaseSliderRange,
  BaseSliderRoot,
  BaseSliderRootProvider,
  BaseSliderThumb,
  BaseSliderTrack,
  BaseSliderValueText,
} from './base-slider';
import { SliderStyleProvider, useSliderStyles } from './slider.context';
import { sliderRecipe } from './slider.recipe';
import type {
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

export const SliderRoot = forwardRef<HTMLDivElement, SliderRootProps>(function SliderRoot(
  { className, readOnly, size, variant, ...props },
  ref,
) {
  const s = sliderRecipe({ size, variant });
  return (
    <SliderStyleProvider value={s}>
      <BaseSliderRoot
        {...props}
        ref={ref}
        className={mergeClassNames(s.root, className)}
        data-readonly={readOnly ? '' : undefined}
        readOnly={readOnly}
      />
    </SliderStyleProvider>
  );
});
SliderRoot.displayName = 'Slider.Root';

export const SliderRootProvider = forwardRef<HTMLDivElement, SliderRootProviderProps>(
  function SliderRootProvider({ className, size, variant, ...props }, ref) {
    const s = sliderRecipe({ size, variant });
    return (
      <SliderStyleProvider value={s}>
        <BaseSliderRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </SliderStyleProvider>
    );
  },
);
SliderRootProvider.displayName = 'Slider.RootProvider';

export const SliderLabel = forwardRef<HTMLLabelElement, SliderLabelProps>(function SliderLabel(
  { className, ...props },
  ref,
) {
  const s = useSliderStyles();
  return <BaseSliderLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />;
});
SliderLabel.displayName = 'Slider.Label';

export const SliderControl = forwardRef<HTMLDivElement, SliderControlProps>(function SliderControl(
  { className, ...props },
  ref,
) {
  const s = useSliderStyles();
  return (
    <BaseSliderControl {...props} ref={ref} className={mergeClassNames(s.control, className)} />
  );
});
SliderControl.displayName = 'Slider.Control';

export const SliderTrack = forwardRef<HTMLDivElement, SliderTrackProps>(function SliderTrack(
  { className, ...props },
  ref,
) {
  const s = useSliderStyles();
  return <BaseSliderTrack {...props} ref={ref} className={mergeClassNames(s.track, className)} />;
});
SliderTrack.displayName = 'Slider.Track';

export const SliderRange = forwardRef<HTMLDivElement, SliderRangeProps>(function SliderRange(
  { className, ...props },
  ref,
) {
  const s = useSliderStyles();
  return <BaseSliderRange {...props} ref={ref} className={mergeClassNames(s.range, className)} />;
});
SliderRange.displayName = 'Slider.Range';

export const SliderThumb = forwardRef<HTMLDivElement, SliderThumbProps>(function SliderThumb(
  { className, ...props },
  ref,
) {
  const s = useSliderStyles();
  return <BaseSliderThumb {...props} ref={ref} className={mergeClassNames(s.thumb, className)} />;
});
SliderThumb.displayName = 'Slider.Thumb';

export const SliderHiddenInput = forwardRef<HTMLInputElement, SliderHiddenInputProps>(
  function SliderHiddenInput({ className, ...props }, ref) {
    const s = useSliderStyles();
    return (
      <BaseSliderHiddenInput
        {...props}
        ref={ref}
        className={mergeClassNames(s.hiddenInput, className)}
      />
    );
  },
);
SliderHiddenInput.displayName = 'Slider.HiddenInput';

export const SliderMarkerGroup = forwardRef<HTMLDivElement, SliderMarkerGroupProps>(
  function SliderMarkerGroup({ className, ...props }, ref) {
    const s = useSliderStyles();
    return (
      <BaseSliderMarkerGroup
        {...props}
        ref={ref}
        className={mergeClassNames(s.markerGroup, className)}
      />
    );
  },
);
SliderMarkerGroup.displayName = 'Slider.MarkerGroup';

export const SliderMarker = forwardRef<HTMLSpanElement, SliderMarkerProps>(function SliderMarker(
  { className, ...props },
  ref,
) {
  const s = useSliderStyles();
  return <BaseSliderMarker {...props} ref={ref} className={mergeClassNames(s.marker, className)} />;
});
SliderMarker.displayName = 'Slider.Marker';

export const SliderValueText = forwardRef<HTMLDivElement, SliderValueTextProps>(
  function SliderValueText({ className, ...props }, ref) {
    const s = useSliderStyles();
    return (
      <BaseSliderValueText
        {...props}
        ref={ref}
        className={mergeClassNames(s.valueText, className)}
      />
    );
  },
);
SliderValueText.displayName = 'Slider.ValueText';

export const SliderDraggingIndicator = forwardRef<HTMLSpanElement, SliderDraggingIndicatorProps>(
  function SliderDraggingIndicator({ className, ...props }, ref) {
    const s = useSliderStyles();
    return (
      <BaseSliderDraggingIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(s.draggingIndicator, className)}
      />
    );
  },
);
SliderDraggingIndicator.displayName = 'Slider.DraggingIndicator';

export const SliderContext = BaseSliderContext;

export const Slider = {
  Context: SliderContext,
  Control: SliderControl,
  DraggingIndicator: SliderDraggingIndicator,
  HiddenInput: SliderHiddenInput,
  Label: SliderLabel,
  Marker: SliderMarker,
  MarkerGroup: SliderMarkerGroup,
  Range: SliderRange,
  Root: SliderRoot,
  RootProvider: SliderRootProvider,
  Thumb: SliderThumb,
  Track: SliderTrack,
  ValueText: SliderValueText,
} as const;
