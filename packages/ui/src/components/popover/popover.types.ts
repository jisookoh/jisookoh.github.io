import type { PortalProps as ArkPortalProps } from '@ark-ui/react/portal';
import type {
  PopoverAnchorProps as ArkPopoverAnchorProps,
  PopoverArrowProps as ArkPopoverArrowProps,
  PopoverArrowTipProps as ArkPopoverArrowTipProps,
  PopoverCloseTriggerProps as ArkPopoverCloseTriggerProps,
  PopoverContentProps as ArkPopoverContentProps,
  PopoverContextProps as ArkPopoverContextProps,
  PopoverDescriptionProps as ArkPopoverDescriptionProps,
  PopoverIndicatorProps as ArkPopoverIndicatorProps,
  PopoverPositionerProps as ArkPopoverPositionerProps,
  PopoverRootProps as ArkPopoverRootProps,
  PopoverRootProviderProps as ArkPopoverRootProviderProps,
  PopoverTitleProps as ArkPopoverTitleProps,
  PopoverTriggerProps as ArkPopoverTriggerProps,
} from '@ark-ui/react/popover';
import type { PropsWithChildren } from 'react';

import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { PopoverVariants } from './popover.recipe';

export type PopoverRootProps = RecipeProps<ArkPopoverRootProps, PopoverVariants>;
export type PopoverRootProviderProps = RecipeProps<ArkPopoverRootProviderProps, PopoverVariants>;
export type PopoverAnchorProps = StyledPrimitiveProps<ArkPopoverAnchorProps>;
export type PopoverTriggerProps = StyledPrimitiveProps<ArkPopoverTriggerProps>;
export type PopoverIndicatorProps = StyledPrimitiveProps<ArkPopoverIndicatorProps>;
export type PopoverPositionerProps = StyledPrimitiveProps<ArkPopoverPositionerProps>;
export type PopoverContentProps = StyledPrimitiveProps<ArkPopoverContentProps>;
export type PopoverArrowProps = StyledPrimitiveProps<ArkPopoverArrowProps>;
export type PopoverArrowTipProps = StyledPrimitiveProps<ArkPopoverArrowTipProps>;
export type PopoverTitleProps = StyledPrimitiveProps<ArkPopoverTitleProps>;
export type PopoverDescriptionProps = StyledPrimitiveProps<ArkPopoverDescriptionProps>;
export type PopoverCloseTriggerProps = StyledPrimitiveProps<ArkPopoverCloseTriggerProps>;
export type PopoverContextProps = ArkPopoverContextProps;
export type PopoverPortalProps = PropsWithChildren<ArkPortalProps>;
