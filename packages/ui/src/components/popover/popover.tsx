'use client';

import { createStyledPart } from '../../internal';
import {
  BasePopoverAnchor,
  BasePopoverArrow,
  BasePopoverArrowTip,
  BasePopoverCloseTrigger,
  BasePopoverContent,
  BasePopoverContext,
  BasePopoverDescription,
  BasePopoverIndicator,
  BasePopoverPortal,
  BasePopoverPositioner,
  BasePopoverRoot,
  BasePopoverRootProvider,
  BasePopoverTitle,
  BasePopoverTrigger,
} from './base-popover';
import { PopoverStyleProvider, usePopoverStyles } from './popover.context';
import { popoverRecipe } from './popover.recipe';
import type {
  PopoverAnchorProps,
  PopoverArrowProps,
  PopoverArrowTipProps,
  PopoverCloseTriggerProps,
  PopoverContentProps,
  PopoverDescriptionProps,
  PopoverIndicatorProps,
  PopoverPortalProps,
  PopoverPositionerProps,
  PopoverRootProps,
  PopoverRootProviderProps,
  PopoverTitleProps,
  PopoverTriggerProps,
} from './popover.types';

export function PopoverRoot({ size, variant, ...props }: PopoverRootProps) {
  return (
    <PopoverStyleProvider value={popoverRecipe({ size, variant })}>
      <BasePopoverRoot {...props} />
    </PopoverStyleProvider>
  );
}
PopoverRoot.displayName = 'Popover.Root';

export function PopoverRootProvider({ size, variant, ...props }: PopoverRootProviderProps) {
  return (
    <PopoverStyleProvider value={popoverRecipe({ size, variant })}>
      <BasePopoverRootProvider {...props} />
    </PopoverStyleProvider>
  );
}
PopoverRootProvider.displayName = 'Popover.RootProvider';

export const PopoverAnchor = createStyledPart<HTMLDivElement, PopoverAnchorProps, 'anchor'>(
  BasePopoverAnchor,
  usePopoverStyles,
  'anchor',
  'Popover.Anchor',
);
export const PopoverTrigger = createStyledPart<HTMLButtonElement, PopoverTriggerProps, 'trigger'>(
  BasePopoverTrigger,
  usePopoverStyles,
  'trigger',
  'Popover.Trigger',
);
export const PopoverIndicator = createStyledPart<
  HTMLDivElement,
  PopoverIndicatorProps,
  'indicator'
>(BasePopoverIndicator, usePopoverStyles, 'indicator', 'Popover.Indicator');
export const PopoverPositioner = createStyledPart<
  HTMLDivElement,
  PopoverPositionerProps,
  'positioner'
>(BasePopoverPositioner, usePopoverStyles, 'positioner', 'Popover.Positioner');
export const PopoverContent = createStyledPart<HTMLDivElement, PopoverContentProps, 'content'>(
  BasePopoverContent,
  usePopoverStyles,
  'content',
  'Popover.Content',
);
export const PopoverArrow = createStyledPart<HTMLDivElement, PopoverArrowProps, 'arrow'>(
  BasePopoverArrow,
  usePopoverStyles,
  'arrow',
  'Popover.Arrow',
);
export const PopoverArrowTip = createStyledPart<HTMLDivElement, PopoverArrowTipProps, 'arrowTip'>(
  BasePopoverArrowTip,
  usePopoverStyles,
  'arrowTip',
  'Popover.ArrowTip',
);
export const PopoverTitle = createStyledPart<HTMLDivElement, PopoverTitleProps, 'title'>(
  BasePopoverTitle,
  usePopoverStyles,
  'title',
  'Popover.Title',
);
export const PopoverDescription = createStyledPart<
  HTMLDivElement,
  PopoverDescriptionProps,
  'description'
>(BasePopoverDescription, usePopoverStyles, 'description', 'Popover.Description');
export const PopoverCloseTrigger = createStyledPart<
  HTMLButtonElement,
  PopoverCloseTriggerProps,
  'closeTrigger'
>(BasePopoverCloseTrigger, usePopoverStyles, 'closeTrigger', 'Popover.CloseTrigger');

export function PopoverPortal(props: PopoverPortalProps) {
  return <BasePopoverPortal {...props} />;
}
PopoverPortal.displayName = 'Popover.Portal';

export const PopoverContext = BasePopoverContext;

export const Popover = {
  Anchor: PopoverAnchor,
  Arrow: PopoverArrow,
  ArrowTip: PopoverArrowTip,
  CloseTrigger: PopoverCloseTrigger,
  Content: PopoverContent,
  Context: PopoverContext,
  Description: PopoverDescription,
  Indicator: PopoverIndicator,
  Portal: PopoverPortal,
  Positioner: PopoverPositioner,
  Root: PopoverRoot,
  RootProvider: PopoverRootProvider,
  Title: PopoverTitle,
  Trigger: PopoverTrigger,
} as const;
