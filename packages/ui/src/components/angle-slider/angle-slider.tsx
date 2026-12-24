'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseAngleSliderContext,
  BaseAngleSliderControl,
  BaseAngleSliderHiddenInput,
  BaseAngleSliderLabel,
  BaseAngleSliderMarker,
  BaseAngleSliderMarkerGroup,
  BaseAngleSliderRoot,
  BaseAngleSliderRootProvider,
  BaseAngleSliderThumb,
  BaseAngleSliderValueText,
} from './base-angle-slider';
import { AngleSliderStyleProvider, useAngleSliderStyles } from './angle-slider.context';
import { angleSliderRecipe } from './angle-slider.recipe';
import type {
  AngleSliderControlProps,
  AngleSliderHiddenInputProps,
  AngleSliderLabelProps,
  AngleSliderMarkerGroupProps,
  AngleSliderMarkerProps,
  AngleSliderRootProps,
  AngleSliderRootProviderProps,
  AngleSliderThumbProps,
  AngleSliderValueTextProps,
} from './angle-slider.types';

export const AngleSliderRoot = forwardRef<HTMLDivElement, AngleSliderRootProps>(
  function AngleSliderRoot({ className, size, variant, ...props }, ref) {
    const s = angleSliderRecipe({ size, variant });
    return (
      <AngleSliderStyleProvider value={s}>
        <BaseAngleSliderRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
      </AngleSliderStyleProvider>
    );
  },
);
AngleSliderRoot.displayName = 'AngleSlider.Root';

export const AngleSliderRootProvider = forwardRef<HTMLDivElement, AngleSliderRootProviderProps>(
  function AngleSliderRootProvider({ className, size, variant, ...props }, ref) {
    const s = angleSliderRecipe({ size, variant });
    return (
      <AngleSliderStyleProvider value={s}>
        <BaseAngleSliderRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </AngleSliderStyleProvider>
    );
  },
);
AngleSliderRootProvider.displayName = 'AngleSlider.RootProvider';

export const AngleSliderLabel = forwardRef<HTMLLabelElement, AngleSliderLabelProps>(
  function AngleSliderLabel({ className, ...props }, ref) {
    const s = useAngleSliderStyles();
    return (
      <BaseAngleSliderLabel {...props} ref={ref} className={mergeClassNames(s.label, className)} />
    );
  },
);
AngleSliderLabel.displayName = 'AngleSlider.Label';

export const AngleSliderControl = forwardRef<HTMLDivElement, AngleSliderControlProps>(
  function AngleSliderControl({ className, ...props }, ref) {
    const s = useAngleSliderStyles();
    return (
      <BaseAngleSliderControl
        {...props}
        ref={ref}
        className={mergeClassNames(s.control, className)}
      />
    );
  },
);
AngleSliderControl.displayName = 'AngleSlider.Control';

export const AngleSliderThumb = forwardRef<HTMLDivElement, AngleSliderThumbProps>(
  function AngleSliderThumb({ className, ...props }, ref) {
    const s = useAngleSliderStyles();
    return (
      <BaseAngleSliderThumb {...props} ref={ref} className={mergeClassNames(s.thumb, className)} />
    );
  },
);
AngleSliderThumb.displayName = 'AngleSlider.Thumb';

export const AngleSliderMarkerGroup = forwardRef<HTMLDivElement, AngleSliderMarkerGroupProps>(
  function AngleSliderMarkerGroup({ className, ...props }, ref) {
    const s = useAngleSliderStyles();
    return (
      <BaseAngleSliderMarkerGroup
        {...props}
        ref={ref}
        className={mergeClassNames(s.markerGroup, className)}
      />
    );
  },
);
AngleSliderMarkerGroup.displayName = 'AngleSlider.MarkerGroup';

export const AngleSliderMarker = forwardRef<HTMLDivElement, AngleSliderMarkerProps>(
  function AngleSliderMarker({ className, ...props }, ref) {
    const s = useAngleSliderStyles();
    return (
      <BaseAngleSliderMarker
        {...props}
        ref={ref}
        className={mergeClassNames(s.marker, className)}
      />
    );
  },
);
AngleSliderMarker.displayName = 'AngleSlider.Marker';

export const AngleSliderValueText = forwardRef<HTMLDivElement, AngleSliderValueTextProps>(
  function AngleSliderValueText({ className, ...props }, ref) {
    const s = useAngleSliderStyles();
    return (
      <BaseAngleSliderValueText
        {...props}
        ref={ref}
        className={mergeClassNames(s.valueText, className)}
      />
    );
  },
);
AngleSliderValueText.displayName = 'AngleSlider.ValueText';

export const AngleSliderHiddenInput = forwardRef<HTMLInputElement, AngleSliderHiddenInputProps>(
  function AngleSliderHiddenInput({ className, ...props }, ref) {
    const s = useAngleSliderStyles();
    return (
      <BaseAngleSliderHiddenInput
        {...props}
        ref={ref}
        className={mergeClassNames(s.hiddenInput, className)}
      />
    );
  },
);
AngleSliderHiddenInput.displayName = 'AngleSlider.HiddenInput';

export const AngleSliderContext = BaseAngleSliderContext;

export const AngleSlider = {
  Context: AngleSliderContext,
  Control: AngleSliderControl,
  HiddenInput: AngleSliderHiddenInput,
  Label: AngleSliderLabel,
  Marker: AngleSliderMarker,
  MarkerGroup: AngleSliderMarkerGroup,
  Root: AngleSliderRoot,
  RootProvider: AngleSliderRootProvider,
  Thumb: AngleSliderThumb,
  ValueText: AngleSliderValueText,
} as const;
