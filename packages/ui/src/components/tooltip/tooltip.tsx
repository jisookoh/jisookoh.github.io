'use client';
import { createStyledPart } from '../../internal';
import {
  BaseTooltipArrow,
  BaseTooltipArrowTip,
  BaseTooltipContent,
  BaseTooltipContext,
  BaseTooltipPortal,
  BaseTooltipPositioner,
  BaseTooltipRoot,
  BaseTooltipRootProvider,
  BaseTooltipTrigger,
} from './base-tooltip';
import { TooltipStyleProvider, useTooltipStyles } from './tooltip.context';
import { tooltipRecipe } from './tooltip.recipe';
import type {
  TooltipArrowProps,
  TooltipArrowTipProps,
  TooltipContentProps,
  TooltipPortalProps,
  TooltipPositionerProps,
  TooltipRootProps,
  TooltipRootProviderProps,
  TooltipTriggerProps,
} from './tooltip.types';

export function TooltipRoot({ size, variant, ...props }: TooltipRootProps) {
  return (
    <TooltipStyleProvider value={tooltipRecipe({ size, variant })}>
      <BaseTooltipRoot {...props} />
    </TooltipStyleProvider>
  );
}
TooltipRoot.displayName = 'Tooltip.Root';

export function TooltipRootProvider({ size, variant, ...props }: TooltipRootProviderProps) {
  return (
    <TooltipStyleProvider value={tooltipRecipe({ size, variant })}>
      <BaseTooltipRootProvider {...props} />
    </TooltipStyleProvider>
  );
}
TooltipRootProvider.displayName = 'Tooltip.RootProvider';

export const TooltipTrigger = createStyledPart<HTMLButtonElement, TooltipTriggerProps, 'trigger'>(
  BaseTooltipTrigger,
  useTooltipStyles,
  'trigger',
  'Tooltip.Trigger',
);

export const TooltipPositioner = createStyledPart<
  HTMLDivElement,
  TooltipPositionerProps,
  'positioner'
>(BaseTooltipPositioner, useTooltipStyles, 'positioner', 'Tooltip.Positioner');

export const TooltipContent = createStyledPart<HTMLDivElement, TooltipContentProps, 'content'>(
  BaseTooltipContent,
  useTooltipStyles,
  'content',
  'Tooltip.Content',
);

export const TooltipArrow = createStyledPart<HTMLDivElement, TooltipArrowProps, 'arrow'>(
  BaseTooltipArrow,
  useTooltipStyles,
  'arrow',
  'Tooltip.Arrow',
);

export const TooltipArrowTip = createStyledPart<HTMLDivElement, TooltipArrowTipProps, 'arrowTip'>(
  BaseTooltipArrowTip,
  useTooltipStyles,
  'arrowTip',
  'Tooltip.ArrowTip',
);

export function TooltipPortal(props: TooltipPortalProps) {
  return <BaseTooltipPortal {...props} />;
}
TooltipPortal.displayName = 'Tooltip.Portal';

export const TooltipContext = BaseTooltipContext;
export const Tooltip = {
  Arrow: TooltipArrow,
  ArrowTip: TooltipArrowTip,
  Content: TooltipContent,
  Context: TooltipContext,
  Portal: TooltipPortal,
  Positioner: TooltipPositioner,
  Root: TooltipRoot,
  RootProvider: TooltipRootProvider,
  Trigger: TooltipTrigger,
} as const;
