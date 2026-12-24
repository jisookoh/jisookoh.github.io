'use client';

import { forwardRef, useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseNavigationMenuArrow,
  BaseNavigationMenuContent,
  BaseNavigationMenuContext,
  BaseNavigationMenuIndicator,
  BaseNavigationMenuItem,
  BaseNavigationMenuItemIndicator,
  BaseNavigationMenuLink,
  BaseNavigationMenuList,
  BaseNavigationMenuPortal,
  BaseNavigationMenuRoot,
  BaseNavigationMenuRootProvider,
  BaseNavigationMenuTrigger,
  BaseNavigationMenuViewport,
  BaseNavigationMenuViewportPositioner,
  useNavigationMenuContext as useBaseNavigationMenuContext,
} from './base-navigation-menu';
import { NavigationMenuStyleProvider, useNavigationMenuStyles } from './navigation-menu.context';
import { navigationMenuRecipe } from './navigation-menu.recipe';
import type {
  NavigationMenuArrowProps,
  NavigationMenuContentProps,
  NavigationMenuIndicatorProps,
  NavigationMenuItemIndicatorProps,
  NavigationMenuItemProps,
  NavigationMenuLinkProps,
  NavigationMenuListProps,
  NavigationMenuPortalProps,
  NavigationMenuRootProps,
  NavigationMenuRootProviderProps,
  NavigationMenuTriggerProps,
  NavigationMenuViewportPositionerProps,
  NavigationMenuViewportProps,
} from './navigation-menu.types';

const subscribeToClientEnvironment = () => () => undefined;

function useIsServerRender() {
  return useSyncExternalStore(
    subscribeToClientEnvironment,
    () => false,
    () => true,
  );
}

interface NavigationMenuPositioningStyle extends CSSProperties {
  '--viewport-x'?: string | undefined;
  '--viewport-y'?: string | undefined;
}

export const NavigationMenuRoot = forwardRef<HTMLElement, NavigationMenuRootProps>(
  function NavigationMenuRoot({ className, size, variant, ...rootProps }, ref) {
    const styles = navigationMenuRecipe({ size, variant });

    return (
      <NavigationMenuStyleProvider value={styles}>
        <BaseNavigationMenuRoot
          {...rootProps}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </NavigationMenuStyleProvider>
    );
  },
);
NavigationMenuRoot.displayName = 'NavigationMenu.Root';

export const NavigationMenuRootProvider = forwardRef<HTMLElement, NavigationMenuRootProviderProps>(
  function NavigationMenuRootProvider({ className, size, variant, ...rootProviderProps }, ref) {
    const styles = navigationMenuRecipe({ size, variant });

    return (
      <NavigationMenuStyleProvider value={styles}>
        <BaseNavigationMenuRootProvider
          {...rootProviderProps}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </NavigationMenuStyleProvider>
    );
  },
);
NavigationMenuRootProvider.displayName = 'NavigationMenu.RootProvider';

export const NavigationMenuList = forwardRef<HTMLDivElement, NavigationMenuListProps>(
  function NavigationMenuList({ className, ...listProps }, ref) {
    const styles = useNavigationMenuStyles();
    return (
      <BaseNavigationMenuList
        {...listProps}
        ref={ref}
        className={mergeClassNames(styles.list, className)}
      />
    );
  },
);
NavigationMenuList.displayName = 'NavigationMenu.List';

export const NavigationMenuItem = forwardRef<HTMLDivElement, NavigationMenuItemProps>(
  function NavigationMenuItem({ className, ...itemProps }, ref) {
    const styles = useNavigationMenuStyles();
    return (
      <BaseNavigationMenuItem
        {...itemProps}
        ref={ref}
        className={mergeClassNames(styles.item, className)}
      />
    );
  },
);
NavigationMenuItem.displayName = 'NavigationMenu.Item';

export const NavigationMenuTrigger = forwardRef<HTMLButtonElement, NavigationMenuTriggerProps>(
  function NavigationMenuTrigger({ className, ...triggerProps }, ref) {
    const styles = useNavigationMenuStyles();
    return (
      <BaseNavigationMenuTrigger
        {...triggerProps}
        ref={ref}
        className={mergeClassNames(styles.trigger, className)}
      />
    );
  },
);
NavigationMenuTrigger.displayName = 'NavigationMenu.Trigger';

export const NavigationMenuItemIndicator = forwardRef<
  HTMLDivElement,
  NavigationMenuItemIndicatorProps
>(function NavigationMenuItemIndicator({ className, ...itemIndicatorProps }, ref) {
  const styles = useNavigationMenuStyles();
  return (
    <BaseNavigationMenuItemIndicator
      {...itemIndicatorProps}
      ref={ref}
      className={mergeClassNames(styles.itemIndicator, className)}
    />
  );
});
NavigationMenuItemIndicator.displayName = 'NavigationMenu.ItemIndicator';

export const NavigationMenuLink = forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  function NavigationMenuLink({ className, ...linkProps }, ref) {
    const styles = useNavigationMenuStyles();
    return (
      <BaseNavigationMenuLink
        {...linkProps}
        ref={ref}
        className={mergeClassNames(styles.link, className)}
      />
    );
  },
);
NavigationMenuLink.displayName = 'NavigationMenu.Link';

export const NavigationMenuContent = forwardRef<HTMLDivElement, NavigationMenuContentProps>(
  function NavigationMenuContent({ className, ...contentProps }, ref) {
    const styles = useNavigationMenuStyles();
    const isServerRender = useIsServerRender();

    if (isServerRender) {
      return null;
    }

    return (
      <BaseNavigationMenuContent
        {...contentProps}
        ref={ref}
        className={mergeClassNames(styles.content, className)}
      />
    );
  },
);
NavigationMenuContent.displayName = 'NavigationMenu.Content';

export const NavigationMenuIndicator = forwardRef<HTMLDivElement, NavigationMenuIndicatorProps>(
  function NavigationMenuIndicator({ className, ...indicatorProps }, ref) {
    const styles = useNavigationMenuStyles();
    return (
      <BaseNavigationMenuIndicator
        {...indicatorProps}
        ref={ref}
        className={mergeClassNames(styles.indicator, className)}
      />
    );
  },
);
NavigationMenuIndicator.displayName = 'NavigationMenu.Indicator';

export const NavigationMenuViewportPositioner = forwardRef<
  HTMLDivElement,
  NavigationMenuViewportPositionerProps
>(function NavigationMenuViewportPositioner({ className, ...positionerProps }, ref) {
  const styles = useNavigationMenuStyles();
  const navigationMenu = useBaseNavigationMenuContext();
  const rootStyle = navigationMenu.getRootProps().style as
    NavigationMenuPositioningStyle | undefined;
  const consumerStyle = positionerProps.style;
  const positioningStyle: NavigationMenuPositioningStyle = {
    '--viewport-x': rootStyle?.['--viewport-x'],
    '--viewport-y': rootStyle?.['--viewport-y'],
    ...consumerStyle,
  };

  return (
    <BaseNavigationMenuViewportPositioner
      {...positionerProps}
      ref={ref}
      style={positioningStyle}
      className={mergeClassNames(styles.viewportPositioner, className)}
    />
  );
});
NavigationMenuViewportPositioner.displayName = 'NavigationMenu.ViewportPositioner';

export const NavigationMenuViewport = forwardRef<HTMLDivElement, NavigationMenuViewportProps>(
  function NavigationMenuViewport({ className, ...viewportProps }, ref) {
    const styles = useNavigationMenuStyles();
    return (
      <BaseNavigationMenuViewport
        {...viewportProps}
        ref={ref}
        className={mergeClassNames(styles.viewport, className)}
      />
    );
  },
);
NavigationMenuViewport.displayName = 'NavigationMenu.Viewport';

export const NavigationMenuArrow = forwardRef<HTMLDivElement, NavigationMenuArrowProps>(
  function NavigationMenuArrow({ className, ...arrowProps }, ref) {
    const styles = useNavigationMenuStyles();
    return (
      <BaseNavigationMenuArrow
        {...arrowProps}
        ref={ref}
        className={mergeClassNames(styles.arrow, className)}
      />
    );
  },
);
NavigationMenuArrow.displayName = 'NavigationMenu.Arrow';

export function NavigationMenuPortal(portalProps: NavigationMenuPortalProps) {
  return <BaseNavigationMenuPortal {...portalProps} />;
}
NavigationMenuPortal.displayName = 'NavigationMenu.Portal';

export const NavigationMenuContext = BaseNavigationMenuContext;

export const NavigationMenu = {
  Arrow: NavigationMenuArrow,
  Content: NavigationMenuContent,
  Context: NavigationMenuContext,
  Indicator: NavigationMenuIndicator,
  Item: NavigationMenuItem,
  ItemIndicator: NavigationMenuItemIndicator,
  Link: NavigationMenuLink,
  List: NavigationMenuList,
  Portal: NavigationMenuPortal,
  Root: NavigationMenuRoot,
  RootProvider: NavigationMenuRootProvider,
  Trigger: NavigationMenuTrigger,
  Viewport: NavigationMenuViewport,
  ViewportPositioner: NavigationMenuViewportPositioner,
} as const;
