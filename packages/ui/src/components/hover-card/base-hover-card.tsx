'use client';

import {
  HoverCard as ArkHoverCard,
  useHoverCard,
  useHoverCardContext,
} from '@ark-ui/react/hover-card';
import { Portal as ArkPortal } from '../../internal/portal';

export const BaseHoverCardRoot = ArkHoverCard.Root;
export const BaseHoverCardRootProvider = ArkHoverCard.RootProvider;
export const BaseHoverCardTrigger = ArkHoverCard.Trigger;
export const BaseHoverCardPositioner = ArkHoverCard.Positioner;
export const BaseHoverCardContent = ArkHoverCard.Content;
export const BaseHoverCardArrow = ArkHoverCard.Arrow;
export const BaseHoverCardArrowTip = ArkHoverCard.ArrowTip;
export const BaseHoverCardContext = ArkHoverCard.Context;
export const BaseHoverCardPortal = ArkPortal;

export { useHoverCard, useHoverCardContext };
