'use client';

import {
  ColorPicker as ArkColorPicker,
  useColorPicker,
  useColorPickerContext,
} from '@ark-ui/react/color-picker';
import { Portal as ArkPortal } from '../../internal/portal';

export const BaseColorPickerRoot = ArkColorPicker.Root;
export const BaseColorPickerRootProvider = ArkColorPicker.RootProvider;
export const BaseColorPickerLabel = ArkColorPicker.Label;
export const BaseColorPickerControl = ArkColorPicker.Control;
export const BaseColorPickerTrigger = ArkColorPicker.Trigger;
export const BaseColorPickerValueText = ArkColorPicker.ValueText;
export const BaseColorPickerValueSwatch = ArkColorPicker.ValueSwatch;
export const BaseColorPickerPositioner = ArkColorPicker.Positioner;
export const BaseColorPickerContent = ArkColorPicker.Content;
export const BaseColorPickerArea = ArkColorPicker.Area;
export const BaseColorPickerAreaBackground = ArkColorPicker.AreaBackground;
export const BaseColorPickerAreaThumb = ArkColorPicker.AreaThumb;
export const BaseColorPickerChannelSlider = ArkColorPicker.ChannelSlider;
export const BaseColorPickerChannelSliderLabel = ArkColorPicker.ChannelSliderLabel;
export const BaseColorPickerChannelSliderTrack = ArkColorPicker.ChannelSliderTrack;
export const BaseColorPickerChannelSliderThumb = ArkColorPicker.ChannelSliderThumb;
export const BaseColorPickerChannelSliderValueText = ArkColorPicker.ChannelSliderValueText;
export const BaseColorPickerChannelInput = ArkColorPicker.ChannelInput;
export const BaseColorPickerTransparencyGrid = ArkColorPicker.TransparencyGrid;
export const BaseColorPickerSwatchGroup = ArkColorPicker.SwatchGroup;
export const BaseColorPickerSwatchTrigger = ArkColorPicker.SwatchTrigger;
export const BaseColorPickerSwatchIndicator = ArkColorPicker.SwatchIndicator;
export const BaseColorPickerSwatch = ArkColorPicker.Swatch;
export const BaseColorPickerEyeDropperTrigger = ArkColorPicker.EyeDropperTrigger;
export const BaseColorPickerFormatTrigger = ArkColorPicker.FormatTrigger;
export const BaseColorPickerFormatSelect = ArkColorPicker.FormatSelect;
export const BaseColorPickerView = ArkColorPicker.View;
export const BaseColorPickerHiddenInput = ArkColorPicker.HiddenInput;
export const BaseColorPickerContext = ArkColorPicker.Context;
export const BaseColorPickerPortal = ArkPortal;

export { useColorPicker, useColorPickerContext };
