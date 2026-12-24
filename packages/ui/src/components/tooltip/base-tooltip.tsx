'use client';

import { Tooltip as ArkTooltip, useTooltip, useTooltipContext } from '@ark-ui/react/tooltip';
import { Portal as ArkPortal } from '../../internal/portal';

export const BaseTooltipRoot = ArkTooltip.Root;
export const BaseTooltipRootProvider = ArkTooltip.RootProvider;
export const BaseTooltipTrigger = ArkTooltip.Trigger;
export const BaseTooltipPositioner = ArkTooltip.Positioner;
export const BaseTooltipContent = ArkTooltip.Content;
export const BaseTooltipArrow = ArkTooltip.Arrow;
export const BaseTooltipArrowTip = ArkTooltip.ArrowTip;
export const BaseTooltipContext = ArkTooltip.Context;
export const BaseTooltipPortal = ArkPortal;
export { useTooltip, useTooltipContext };
