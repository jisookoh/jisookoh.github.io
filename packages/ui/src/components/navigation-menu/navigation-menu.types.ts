import type {
  NavigationMenuArrowProps as ArkNavigationMenuArrowProps,
  NavigationMenuContentProps as ArkNavigationMenuContentProps,
  NavigationMenuContextProps as ArkNavigationMenuContextProps,
  NavigationMenuIndicatorProps as ArkNavigationMenuIndicatorProps,
  NavigationMenuItemIndicatorProps as ArkNavigationMenuItemIndicatorProps,
  NavigationMenuItemProps as ArkNavigationMenuItemProps,
  NavigationMenuLinkProps as ArkNavigationMenuLinkProps,
  NavigationMenuListProps as ArkNavigationMenuListProps,
  NavigationMenuRootProps as ArkNavigationMenuRootProps,
  NavigationMenuRootProviderProps as ArkNavigationMenuRootProviderProps,
  NavigationMenuTriggerProps as ArkNavigationMenuTriggerProps,
  NavigationMenuViewportPositionerProps as ArkNavigationMenuViewportPositionerProps,
  NavigationMenuViewportProps as ArkNavigationMenuViewportProps,
} from '@ark-ui/react/navigation-menu';
import type { PortalProps as ArkPortalProps } from '@ark-ui/react/portal';
import type { PropsWithChildren } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { NavigationMenuVariants } from './navigation-menu.recipe';

export type NavigationMenuRootProps = StyledPrimitiveProps<
  ArkNavigationMenuRootProps,
  NavigationMenuVariants
>;

export type NavigationMenuRootProviderProps = StyledPrimitiveProps<
  ArkNavigationMenuRootProviderProps,
  NavigationMenuVariants
>;

export type NavigationMenuListProps = StyledPrimitiveProps<ArkNavigationMenuListProps>;
export type NavigationMenuItemProps = StyledPrimitiveProps<ArkNavigationMenuItemProps>;
export type NavigationMenuTriggerProps = StyledPrimitiveProps<ArkNavigationMenuTriggerProps>;
export type NavigationMenuItemIndicatorProps =
  StyledPrimitiveProps<ArkNavigationMenuItemIndicatorProps>;
export type NavigationMenuLinkProps = StyledPrimitiveProps<ArkNavigationMenuLinkProps>;
export type NavigationMenuContentProps = StyledPrimitiveProps<ArkNavigationMenuContentProps>;
export type NavigationMenuIndicatorProps = StyledPrimitiveProps<ArkNavigationMenuIndicatorProps>;
export type NavigationMenuViewportPositionerProps =
  StyledPrimitiveProps<ArkNavigationMenuViewportPositionerProps>;
export type NavigationMenuViewportProps = StyledPrimitiveProps<ArkNavigationMenuViewportProps>;
export type NavigationMenuArrowProps = StyledPrimitiveProps<ArkNavigationMenuArrowProps>;
export type NavigationMenuContextProps = ArkNavigationMenuContextProps;
export type NavigationMenuPortalProps = PropsWithChildren<ArkPortalProps>;
