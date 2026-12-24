import type {
  TooltipArrowProps as ArkArrowProps,
  TooltipArrowTipProps as ArkArrowTipProps,
  TooltipContentProps as ArkContentProps,
  TooltipContextProps as ArkContextProps,
  TooltipPositionerProps as ArkPositionerProps,
  TooltipRootProps as ArkRootProps,
  TooltipRootProviderProps as ArkRootProviderProps,
  TooltipTriggerProps as ArkTriggerProps,
} from '@ark-ui/react/tooltip';
import type { PortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren } from 'react';
import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { TooltipVariants } from './tooltip.recipe';
export type TooltipRootProps = RecipeProps<ArkRootProps, TooltipVariants>;
export type TooltipRootProviderProps = RecipeProps<ArkRootProviderProps, TooltipVariants>;
export type TooltipTriggerProps = StyledPrimitiveProps<ArkTriggerProps>;
export type TooltipPositionerProps = StyledPrimitiveProps<ArkPositionerProps>;
export type TooltipContentProps = StyledPrimitiveProps<ArkContentProps>;
export type TooltipArrowProps = StyledPrimitiveProps<ArkArrowProps>;
export type TooltipArrowTipProps = StyledPrimitiveProps<ArkArrowTipProps>;
export type TooltipContextProps = ArkContextProps;
export type TooltipPortalProps = PropsWithChildren<PortalProps>;
