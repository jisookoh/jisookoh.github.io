'use client';

import {
  NavigationMenu as ArkNavigationMenu,
  useNavigationMenu,
  useNavigationMenuContext,
} from '@ark-ui/react/navigation-menu';
import { Portal as ArkPortal } from '../../internal/portal';

export const BaseNavigationMenuRoot = ArkNavigationMenu.Root;
export const BaseNavigationMenuRootProvider = ArkNavigationMenu.RootProvider;
export const BaseNavigationMenuList = ArkNavigationMenu.List;
export const BaseNavigationMenuItem = ArkNavigationMenu.Item;
export const BaseNavigationMenuTrigger = ArkNavigationMenu.Trigger;
export const BaseNavigationMenuItemIndicator = ArkNavigationMenu.ItemIndicator;
export const BaseNavigationMenuLink = ArkNavigationMenu.Link;
export const BaseNavigationMenuContent = ArkNavigationMenu.Content;
export const BaseNavigationMenuIndicator = ArkNavigationMenu.Indicator;
export const BaseNavigationMenuViewportPositioner = ArkNavigationMenu.ViewportPositioner;
export const BaseNavigationMenuViewport = ArkNavigationMenu.Viewport;
export const BaseNavigationMenuArrow = ArkNavigationMenu.Arrow;
export const BaseNavigationMenuContext = ArkNavigationMenu.Context;
export const BaseNavigationMenuPortal = ArkPortal;

export { useNavigationMenu, useNavigationMenuContext };
