'use client';

import { forwardRef } from 'react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

import { createStyledPart, mergeClassNames } from '../../internal';
import {
  BaseColorPickerArea,
  BaseColorPickerAreaBackground,
  BaseColorPickerAreaThumb,
  BaseColorPickerChannelInput,
  BaseColorPickerChannelSlider,
  BaseColorPickerChannelSliderLabel,
  BaseColorPickerChannelSliderThumb,
  BaseColorPickerChannelSliderTrack,
  BaseColorPickerChannelSliderValueText,
  BaseColorPickerContent,
  BaseColorPickerContext,
  BaseColorPickerControl,
  BaseColorPickerEyeDropperTrigger,
  BaseColorPickerFormatSelect,
  BaseColorPickerFormatTrigger,
  BaseColorPickerHiddenInput,
  BaseColorPickerLabel,
  BaseColorPickerPortal,
  BaseColorPickerPositioner,
  BaseColorPickerRoot,
  BaseColorPickerRootProvider,
  BaseColorPickerSwatch,
  BaseColorPickerSwatchGroup,
  BaseColorPickerSwatchIndicator,
  BaseColorPickerSwatchTrigger,
  BaseColorPickerTransparencyGrid,
  BaseColorPickerTrigger,
  BaseColorPickerValueSwatch,
  BaseColorPickerValueText,
  BaseColorPickerView,
} from './base-color-picker';
import { ColorPickerStyleProvider, useColorPickerStyles } from './color-picker.context';
import { colorPickerRecipe } from './color-picker.recipe';
import type {
  ColorPickerAreaBackgroundProps,
  ColorPickerAreaProps,
  ColorPickerAreaThumbProps,
  ColorPickerChannelInputProps,
  ColorPickerChannelSliderLabelProps,
  ColorPickerChannelSliderProps,
  ColorPickerChannelSliderThumbProps,
  ColorPickerChannelSliderTrackProps,
  ColorPickerChannelSliderValueTextProps,
  ColorPickerContentProps,
  ColorPickerControlProps,
  ColorPickerEyeDropperTriggerProps,
  ColorPickerFormatSelectProps,
  ColorPickerFormatTriggerProps,
  ColorPickerHiddenInputProps,
  ColorPickerLabelProps,
  ColorPickerPortalProps,
  ColorPickerPositionerProps,
  ColorPickerRootProps,
  ColorPickerRootProviderProps,
  ColorPickerSwatchGroupProps,
  ColorPickerSwatchIndicatorProps,
  ColorPickerSwatchProps,
  ColorPickerSwatchTriggerProps,
  ColorPickerTransparencyGridProps,
  ColorPickerTriggerProps,
  ColorPickerValueSwatchProps,
  ColorPickerValueTextProps,
  ColorPickerViewProps,
} from './color-picker.types';

export const ColorPickerRoot = forwardRef<HTMLDivElement, ColorPickerRootProps>(
  function ColorPickerRoot({ className, size, variant, ...props }, ref) {
    const styles = colorPickerRecipe({ size, variant });
    return (
      <ColorPickerStyleProvider value={styles}>
        <BaseColorPickerRoot
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </ColorPickerStyleProvider>
    );
  },
);
ColorPickerRoot.displayName = 'ColorPicker.Root';

export const ColorPickerRootProvider = forwardRef<HTMLDivElement, ColorPickerRootProviderProps>(
  function ColorPickerRootProvider({ className, size, variant, ...props }, ref) {
    const styles = colorPickerRecipe({ size, variant });
    return (
      <ColorPickerStyleProvider value={styles}>
        <BaseColorPickerRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </ColorPickerStyleProvider>
    );
  },
);
ColorPickerRootProvider.displayName = 'ColorPicker.RootProvider';

function styledPart<
  TElement extends HTMLElement,
  TProps extends { className?: string | undefined },
  TSlot extends keyof ReturnType<typeof colorPickerRecipe> = keyof ReturnType<
    typeof colorPickerRecipe
  >,
>(
  Base: ForwardRefExoticComponent<TProps & RefAttributes<TElement>>,
  slot: TSlot,
  displayName: string,
) {
  return createStyledPart(
    Base,
    useColorPickerStyles as () => Record<TSlot, string>,
    slot,
    displayName,
  );
}

export const ColorPickerLabel = styledPart<HTMLLabelElement, ColorPickerLabelProps>(
  BaseColorPickerLabel,
  'label',
  'ColorPicker.Label',
);
export const ColorPickerControl = styledPart<HTMLDivElement, ColorPickerControlProps>(
  BaseColorPickerControl,
  'control',
  'ColorPicker.Control',
);
export const ColorPickerTrigger = styledPart<HTMLButtonElement, ColorPickerTriggerProps>(
  BaseColorPickerTrigger,
  'trigger',
  'ColorPicker.Trigger',
);
export const ColorPickerValueText = styledPart<HTMLDivElement, ColorPickerValueTextProps>(
  BaseColorPickerValueText,
  'valueText',
  'ColorPicker.ValueText',
);
export const ColorPickerValueSwatch = styledPart<HTMLDivElement, ColorPickerValueSwatchProps>(
  BaseColorPickerValueSwatch,
  'valueSwatch',
  'ColorPicker.ValueSwatch',
);
export const ColorPickerPositioner = styledPart<HTMLDivElement, ColorPickerPositionerProps>(
  BaseColorPickerPositioner,
  'positioner',
  'ColorPicker.Positioner',
);
export const ColorPickerContent = styledPart<HTMLDivElement, ColorPickerContentProps>(
  BaseColorPickerContent,
  'content',
  'ColorPicker.Content',
);
export const ColorPickerArea = styledPart<HTMLDivElement, ColorPickerAreaProps>(
  BaseColorPickerArea,
  'area',
  'ColorPicker.Area',
);
export const ColorPickerAreaBackground = styledPart<HTMLDivElement, ColorPickerAreaBackgroundProps>(
  BaseColorPickerAreaBackground,
  'areaBackground',
  'ColorPicker.AreaBackground',
);
export const ColorPickerAreaThumb = styledPart<HTMLDivElement, ColorPickerAreaThumbProps>(
  BaseColorPickerAreaThumb,
  'areaThumb',
  'ColorPicker.AreaThumb',
);
export const ColorPickerChannelSlider = styledPart<HTMLDivElement, ColorPickerChannelSliderProps>(
  BaseColorPickerChannelSlider,
  'channelSlider',
  'ColorPicker.ChannelSlider',
);
export const ColorPickerChannelSliderLabel = styledPart<
  HTMLLabelElement,
  ColorPickerChannelSliderLabelProps
>(BaseColorPickerChannelSliderLabel, 'channelSliderLabel', 'ColorPicker.ChannelSliderLabel');
export const ColorPickerChannelSliderTrack = styledPart<
  HTMLDivElement,
  ColorPickerChannelSliderTrackProps
>(BaseColorPickerChannelSliderTrack, 'channelSliderTrack', 'ColorPicker.ChannelSliderTrack');
export const ColorPickerChannelSliderThumb = styledPart<
  HTMLDivElement,
  ColorPickerChannelSliderThumbProps
>(BaseColorPickerChannelSliderThumb, 'channelSliderThumb', 'ColorPicker.ChannelSliderThumb');
export const ColorPickerChannelSliderValueText = styledPart<
  HTMLSpanElement,
  ColorPickerChannelSliderValueTextProps
>(
  BaseColorPickerChannelSliderValueText,
  'channelSliderValueText',
  'ColorPicker.ChannelSliderValueText',
);
export const ColorPickerChannelInput = styledPart<HTMLInputElement, ColorPickerChannelInputProps>(
  BaseColorPickerChannelInput,
  'channelInput',
  'ColorPicker.ChannelInput',
);
export const ColorPickerTransparencyGrid = styledPart<
  HTMLDivElement,
  ColorPickerTransparencyGridProps
>(BaseColorPickerTransparencyGrid, 'transparencyGrid', 'ColorPicker.TransparencyGrid');
export const ColorPickerSwatchGroup = styledPart<HTMLDivElement, ColorPickerSwatchGroupProps>(
  BaseColorPickerSwatchGroup,
  'swatchGroup',
  'ColorPicker.SwatchGroup',
);
export const ColorPickerSwatchTrigger = styledPart<
  HTMLButtonElement,
  ColorPickerSwatchTriggerProps
>(BaseColorPickerSwatchTrigger, 'swatchTrigger', 'ColorPicker.SwatchTrigger');
export const ColorPickerSwatchIndicator = styledPart<
  HTMLDivElement,
  ColorPickerSwatchIndicatorProps
>(BaseColorPickerSwatchIndicator, 'swatchIndicator', 'ColorPicker.SwatchIndicator');
export const ColorPickerSwatch = styledPart<HTMLDivElement, ColorPickerSwatchProps>(
  BaseColorPickerSwatch,
  'swatch',
  'ColorPicker.Swatch',
);
export const ColorPickerEyeDropperTrigger = styledPart<
  HTMLButtonElement,
  ColorPickerEyeDropperTriggerProps
>(BaseColorPickerEyeDropperTrigger, 'eyeDropperTrigger', 'ColorPicker.EyeDropperTrigger');
export const ColorPickerFormatTrigger = styledPart<
  HTMLButtonElement,
  ColorPickerFormatTriggerProps
>(BaseColorPickerFormatTrigger, 'formatTrigger', 'ColorPicker.FormatTrigger');
export const ColorPickerFormatSelect = styledPart<HTMLSelectElement, ColorPickerFormatSelectProps>(
  BaseColorPickerFormatSelect,
  'formatSelect',
  'ColorPicker.FormatSelect',
);
export const ColorPickerView = styledPart<HTMLDivElement, ColorPickerViewProps>(
  BaseColorPickerView,
  'view',
  'ColorPicker.View',
);
export const ColorPickerHiddenInput = styledPart<HTMLInputElement, ColorPickerHiddenInputProps>(
  BaseColorPickerHiddenInput,
  'hiddenInput',
  'ColorPicker.HiddenInput',
);

export function ColorPickerPortal(props: ColorPickerPortalProps) {
  return <BaseColorPickerPortal {...props} />;
}
ColorPickerPortal.displayName = 'ColorPicker.Portal';

export const ColorPickerContext = BaseColorPickerContext;

export const ColorPicker = {
  Area: ColorPickerArea,
  AreaBackground: ColorPickerAreaBackground,
  AreaThumb: ColorPickerAreaThumb,
  ChannelInput: ColorPickerChannelInput,
  ChannelSlider: ColorPickerChannelSlider,
  ChannelSliderLabel: ColorPickerChannelSliderLabel,
  ChannelSliderThumb: ColorPickerChannelSliderThumb,
  ChannelSliderTrack: ColorPickerChannelSliderTrack,
  ChannelSliderValueText: ColorPickerChannelSliderValueText,
  Content: ColorPickerContent,
  Context: ColorPickerContext,
  Control: ColorPickerControl,
  EyeDropperTrigger: ColorPickerEyeDropperTrigger,
  FormatSelect: ColorPickerFormatSelect,
  FormatTrigger: ColorPickerFormatTrigger,
  HiddenInput: ColorPickerHiddenInput,
  Label: ColorPickerLabel,
  Portal: ColorPickerPortal,
  Positioner: ColorPickerPositioner,
  Root: ColorPickerRoot,
  RootProvider: ColorPickerRootProvider,
  Swatch: ColorPickerSwatch,
  SwatchGroup: ColorPickerSwatchGroup,
  SwatchIndicator: ColorPickerSwatchIndicator,
  SwatchTrigger: ColorPickerSwatchTrigger,
  TransparencyGrid: ColorPickerTransparencyGrid,
  Trigger: ColorPickerTrigger,
  ValueSwatch: ColorPickerValueSwatch,
  ValueText: ColorPickerValueText,
  View: ColorPickerView,
} as const;
