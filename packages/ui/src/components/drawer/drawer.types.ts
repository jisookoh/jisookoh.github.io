import type {
  DrawerBackdropProps as ArkDrawerBackdropProps,
  DrawerCloseTriggerProps as ArkDrawerCloseTriggerProps,
  DrawerContentProps as ArkDrawerContentProps,
  DrawerContextProps as ArkDrawerContextProps,
  DrawerDescriptionProps as ArkDrawerDescriptionProps,
  DrawerGrabberIndicatorProps as ArkDrawerGrabberIndicatorProps,
  DrawerGrabberProps as ArkDrawerGrabberProps,
  DrawerIndentBackgroundProps as ArkDrawerIndentBackgroundProps,
  DrawerIndentProps as ArkDrawerIndentProps,
  DrawerPositionerProps as ArkDrawerPositionerProps,
  DrawerRootProps as ArkDrawerRootProps,
  DrawerRootProviderProps as ArkDrawerRootProviderProps,
  DrawerStackProps as ArkDrawerStackProps,
  DrawerSwipeAreaProps as ArkDrawerSwipeAreaProps,
  DrawerTitleProps as ArkDrawerTitleProps,
  DrawerTriggerProps as ArkDrawerTriggerProps,
} from '@ark-ui/react/drawer';
import type { PortalProps as ArkPortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren } from 'react';

import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { DrawerVariants } from './drawer.recipe';

export type DrawerRootProps = RecipeProps<ArkDrawerRootProps, DrawerVariants>;
export type DrawerRootProviderProps = RecipeProps<ArkDrawerRootProviderProps, DrawerVariants>;
export type DrawerStackProps = ArkDrawerStackProps;
export type DrawerTriggerProps = StyledPrimitiveProps<ArkDrawerTriggerProps>;
export type DrawerBackdropProps = StyledPrimitiveProps<ArkDrawerBackdropProps>;
export type DrawerPositionerProps = StyledPrimitiveProps<ArkDrawerPositionerProps>;
export type DrawerContentProps = StyledPrimitiveProps<ArkDrawerContentProps>;
export type DrawerTitleProps = StyledPrimitiveProps<ArkDrawerTitleProps>;
export type DrawerDescriptionProps = StyledPrimitiveProps<ArkDrawerDescriptionProps>;
export type DrawerCloseTriggerProps = StyledPrimitiveProps<ArkDrawerCloseTriggerProps>;
export type DrawerGrabberProps = StyledPrimitiveProps<ArkDrawerGrabberProps>;
export type DrawerGrabberIndicatorProps = StyledPrimitiveProps<ArkDrawerGrabberIndicatorProps>;
export type DrawerSwipeAreaProps = StyledPrimitiveProps<ArkDrawerSwipeAreaProps>;
export type DrawerIndentProps = StyledPrimitiveProps<ArkDrawerIndentProps>;
export type DrawerIndentBackgroundProps = StyledPrimitiveProps<ArkDrawerIndentBackgroundProps>;
export type DrawerContextProps = ArkDrawerContextProps;
export type DrawerPortalProps = PropsWithChildren<ArkPortalProps>;
