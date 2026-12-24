'use client';

import { createStyledPart } from '../../internal';
import {
  BaseHoverCardArrow,
  BaseHoverCardArrowTip,
  BaseHoverCardContent,
  BaseHoverCardContext,
  BaseHoverCardPortal,
  BaseHoverCardPositioner,
  BaseHoverCardRoot,
  BaseHoverCardRootProvider,
  BaseHoverCardTrigger,
} from './base-hover-card';
import { HoverCardStyleProvider, useHoverCardStyles } from './hover-card.context';
import { hoverCardRecipe } from './hover-card.recipe';
import type {
  HoverCardArrowProps,
  HoverCardArrowTipProps,
  HoverCardContentProps,
  HoverCardPortalProps,
  HoverCardPositionerProps,
  HoverCardRootProps,
  HoverCardRootProviderProps,
  HoverCardTriggerProps,
} from './hover-card.types';

export function HoverCardRoot({ size, variant, ...props }: HoverCardRootProps) {
  return (
    <HoverCardStyleProvider value={hoverCardRecipe({ size, variant })}>
      <BaseHoverCardRoot {...props} />
    </HoverCardStyleProvider>
  );
}
HoverCardRoot.displayName = 'HoverCard.Root';

export function HoverCardRootProvider({ size, variant, ...props }: HoverCardRootProviderProps) {
  return (
    <HoverCardStyleProvider value={hoverCardRecipe({ size, variant })}>
      <BaseHoverCardRootProvider {...props} />
    </HoverCardStyleProvider>
  );
}
HoverCardRootProvider.displayName = 'HoverCard.RootProvider';

export const HoverCardTrigger = createStyledPart<
  HTMLButtonElement,
  HoverCardTriggerProps,
  'trigger'
>(BaseHoverCardTrigger, useHoverCardStyles, 'trigger', 'HoverCard.Trigger');
export const HoverCardPositioner = createStyledPart<
  HTMLDivElement,
  HoverCardPositionerProps,
  'positioner'
>(BaseHoverCardPositioner, useHoverCardStyles, 'positioner', 'HoverCard.Positioner');
export const HoverCardContent = createStyledPart<HTMLDivElement, HoverCardContentProps, 'content'>(
  BaseHoverCardContent,
  useHoverCardStyles,
  'content',
  'HoverCard.Content',
);
export const HoverCardArrow = createStyledPart<HTMLDivElement, HoverCardArrowProps, 'arrow'>(
  BaseHoverCardArrow,
  useHoverCardStyles,
  'arrow',
  'HoverCard.Arrow',
);
export const HoverCardArrowTip = createStyledPart<
  HTMLDivElement,
  HoverCardArrowTipProps,
  'arrowTip'
>(BaseHoverCardArrowTip, useHoverCardStyles, 'arrowTip', 'HoverCard.ArrowTip');

export function HoverCardPortal(props: HoverCardPortalProps) {
  return <BaseHoverCardPortal {...props} />;
}
HoverCardPortal.displayName = 'HoverCard.Portal';

export const HoverCardContext = BaseHoverCardContext;

export const HoverCard = {
  Arrow: HoverCardArrow,
  ArrowTip: HoverCardArrowTip,
  Content: HoverCardContent,
  Context: HoverCardContext,
  Portal: HoverCardPortal,
  Positioner: HoverCardPositioner,
  Root: HoverCardRoot,
  RootProvider: HoverCardRootProvider,
  Trigger: HoverCardTrigger,
} as const;
