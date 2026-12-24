import type {
  ColorPickerAreaBackgroundProps as ArkColorPickerAreaBackgroundProps,
  ColorPickerAreaProps as ArkColorPickerAreaProps,
  ColorPickerAreaThumbProps as ArkColorPickerAreaThumbProps,
  ColorPickerChannelInputProps as ArkColorPickerChannelInputProps,
  ColorPickerChannelSliderLabelProps as ArkColorPickerChannelSliderLabelProps,
  ColorPickerChannelSliderProps as ArkColorPickerChannelSliderProps,
  ColorPickerChannelSliderThumbProps as ArkColorPickerChannelSliderThumbProps,
  ColorPickerChannelSliderTrackProps as ArkColorPickerChannelSliderTrackProps,
  ColorPickerChannelSliderValueTextProps as ArkColorPickerChannelSliderValueTextProps,
  ColorPickerContentProps as ArkColorPickerContentProps,
  ColorPickerContextProps as ArkColorPickerContextProps,
  ColorPickerControlProps as ArkColorPickerControlProps,
  ColorPickerEyeDropperTriggerProps as ArkColorPickerEyeDropperTriggerProps,
  ColorPickerFormatSelectProps as ArkColorPickerFormatSelectProps,
  ColorPickerFormatTriggerProps as ArkColorPickerFormatTriggerProps,
  ColorPickerHiddenInputProps as ArkColorPickerHiddenInputProps,
  ColorPickerLabelProps as ArkColorPickerLabelProps,
  ColorPickerPositionerProps as ArkColorPickerPositionerProps,
  ColorPickerRootProps as ArkColorPickerRootProps,
  ColorPickerRootProviderProps as ArkColorPickerRootProviderProps,
  ColorPickerSwatchGroupProps as ArkColorPickerSwatchGroupProps,
  ColorPickerSwatchIndicatorProps as ArkColorPickerSwatchIndicatorProps,
  ColorPickerSwatchProps as ArkColorPickerSwatchProps,
  ColorPickerSwatchTriggerProps as ArkColorPickerSwatchTriggerProps,
  ColorPickerTransparencyGridProps as ArkColorPickerTransparencyGridProps,
  ColorPickerTriggerProps as ArkColorPickerTriggerProps,
  ColorPickerValueSwatchProps as ArkColorPickerValueSwatchProps,
  ColorPickerValueTextProps as ArkColorPickerValueTextProps,
  ColorPickerViewProps as ArkColorPickerViewProps,
} from '@ark-ui/react/color-picker';
import type { PortalProps as ArkPortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { ColorPickerVariants } from './color-picker.recipe';

export type ColorPickerRootProps = StyledPrimitiveProps<
  ArkColorPickerRootProps,
  ColorPickerVariants
>;
export type ColorPickerRootProviderProps = StyledPrimitiveProps<
  ArkColorPickerRootProviderProps,
  ColorPickerVariants
>;
export type ColorPickerLabelProps = StyledPrimitiveProps<ArkColorPickerLabelProps>;
export type ColorPickerControlProps = StyledPrimitiveProps<ArkColorPickerControlProps>;
export type ColorPickerTriggerProps = StyledPrimitiveProps<ArkColorPickerTriggerProps>;
export type ColorPickerValueTextProps = StyledPrimitiveProps<ArkColorPickerValueTextProps>;
export type ColorPickerValueSwatchProps = StyledPrimitiveProps<ArkColorPickerValueSwatchProps>;
export type ColorPickerPositionerProps = StyledPrimitiveProps<ArkColorPickerPositionerProps>;
export type ColorPickerContentProps = StyledPrimitiveProps<ArkColorPickerContentProps>;
export type ColorPickerAreaProps = StyledPrimitiveProps<ArkColorPickerAreaProps>;
export type ColorPickerAreaBackgroundProps =
  StyledPrimitiveProps<ArkColorPickerAreaBackgroundProps>;
export type ColorPickerAreaThumbProps = StyledPrimitiveProps<ArkColorPickerAreaThumbProps>;
export type ColorPickerChannelSliderProps = StyledPrimitiveProps<ArkColorPickerChannelSliderProps>;
export type ColorPickerChannelSliderLabelProps =
  StyledPrimitiveProps<ArkColorPickerChannelSliderLabelProps>;
export type ColorPickerChannelSliderTrackProps =
  StyledPrimitiveProps<ArkColorPickerChannelSliderTrackProps>;
export type ColorPickerChannelSliderThumbProps =
  StyledPrimitiveProps<ArkColorPickerChannelSliderThumbProps>;
export type ColorPickerChannelSliderValueTextProps =
  StyledPrimitiveProps<ArkColorPickerChannelSliderValueTextProps>;
export type ColorPickerChannelInputProps = StyledPrimitiveProps<ArkColorPickerChannelInputProps>;
export type ColorPickerTransparencyGridProps =
  StyledPrimitiveProps<ArkColorPickerTransparencyGridProps>;
export type ColorPickerSwatchGroupProps = StyledPrimitiveProps<ArkColorPickerSwatchGroupProps>;
export type ColorPickerSwatchTriggerProps = StyledPrimitiveProps<ArkColorPickerSwatchTriggerProps>;
export type ColorPickerSwatchIndicatorProps =
  StyledPrimitiveProps<ArkColorPickerSwatchIndicatorProps>;
export type ColorPickerSwatchProps = StyledPrimitiveProps<ArkColorPickerSwatchProps>;
export type ColorPickerEyeDropperTriggerProps =
  StyledPrimitiveProps<ArkColorPickerEyeDropperTriggerProps>;
export type ColorPickerFormatTriggerProps = StyledPrimitiveProps<ArkColorPickerFormatTriggerProps>;
export type ColorPickerFormatSelectProps = StyledPrimitiveProps<ArkColorPickerFormatSelectProps>;
export type ColorPickerViewProps = StyledPrimitiveProps<ArkColorPickerViewProps>;
export type ColorPickerHiddenInputProps = StyledPrimitiveProps<ArkColorPickerHiddenInputProps>;
export type ColorPickerPortalProps = PropsWithChildren<ArkPortalProps>;
export type ColorPickerContextProps = ArkColorPickerContextProps;
