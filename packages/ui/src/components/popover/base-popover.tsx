'use client';

import { Portal as ArkPortal } from '../../internal/portal';
import { Popover as ArkPopover, usePopover, usePopoverContext } from '@ark-ui/react/popover';

export const BasePopoverRoot = ArkPopover.Root;
export const BasePopoverRootProvider = ArkPopover.RootProvider;
export const BasePopoverAnchor = ArkPopover.Anchor;
export const BasePopoverTrigger = ArkPopover.Trigger;
export const BasePopoverIndicator = ArkPopover.Indicator;
export const BasePopoverPositioner = ArkPopover.Positioner;
export const BasePopoverContent = ArkPopover.Content;
export const BasePopoverArrow = ArkPopover.Arrow;
export const BasePopoverArrowTip = ArkPopover.ArrowTip;
export const BasePopoverTitle = ArkPopover.Title;
export const BasePopoverDescription = ArkPopover.Description;
export const BasePopoverCloseTrigger = ArkPopover.CloseTrigger;
export const BasePopoverContext = ArkPopover.Context;
export const BasePopoverPortal = ArkPortal;

export { usePopover, usePopoverContext };
