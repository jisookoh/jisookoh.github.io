'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseTabsContent,
  BaseTabsContext,
  BaseTabsIndicator,
  BaseTabsList,
  BaseTabsRoot,
  BaseTabsRootProvider,
  BaseTabsTrigger,
} from './base-tabs';
import { TabsStyleProvider, useTabsStyles } from './tabs.context';
import { tabsRecipe } from './tabs.recipe';
import type {
  TabsContentProps,
  TabsIndicatorProps,
  TabsListProps,
  TabsRootProps,
  TabsRootProviderProps,
  TabsTriggerProps,
} from './tabs.types';

export const TabsRoot = forwardRef<HTMLDivElement, TabsRootProps>(function TabsRoot(
  { className, size, variant, ...rootProps },
  ref,
) {
  const styles = tabsRecipe({ size, variant });

  return (
    <TabsStyleProvider value={styles}>
      <BaseTabsRoot {...rootProps} ref={ref} className={mergeClassNames(styles.root, className)} />
    </TabsStyleProvider>
  );
});
TabsRoot.displayName = 'Tabs.Root';

export const TabsRootProvider = forwardRef<HTMLDivElement, TabsRootProviderProps>(
  function TabsRootProvider({ className, size, variant, ...rootProviderProps }, ref) {
    const styles = tabsRecipe({ size, variant });

    return (
      <TabsStyleProvider value={styles}>
        <BaseTabsRootProvider
          {...rootProviderProps}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </TabsStyleProvider>
    );
  },
);
TabsRootProvider.displayName = 'Tabs.RootProvider';

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { className, ...listProps },
  ref,
) {
  const styles = useTabsStyles();

  return (
    <BaseTabsList {...listProps} ref={ref} className={mergeClassNames(styles.list, className)} />
  );
});
TabsList.displayName = 'Tabs.List';

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(function TabsTrigger(
  { className, ...triggerProps },
  ref,
) {
  const styles = useTabsStyles();

  return (
    <BaseTabsTrigger
      {...triggerProps}
      ref={ref}
      className={mergeClassNames(styles.trigger, className)}
    />
  );
});
TabsTrigger.displayName = 'Tabs.Trigger';

export const TabsContent = forwardRef<HTMLDivElement, TabsContentProps>(function TabsContent(
  { className, ...contentProps },
  ref,
) {
  const styles = useTabsStyles();

  return (
    <BaseTabsContent
      {...contentProps}
      ref={ref}
      className={mergeClassNames(styles.content, className)}
    />
  );
});
TabsContent.displayName = 'Tabs.Content';

export const TabsIndicator = forwardRef<HTMLDivElement, TabsIndicatorProps>(function TabsIndicator(
  { className, ...indicatorProps },
  ref,
) {
  const styles = useTabsStyles();

  return (
    <BaseTabsIndicator
      {...indicatorProps}
      ref={ref}
      className={mergeClassNames(styles.indicator, className)}
    />
  );
});
TabsIndicator.displayName = 'Tabs.Indicator';

export const TabsContext = BaseTabsContext;

export const Tabs = {
  Content: TabsContent,
  Context: TabsContext,
  Indicator: TabsIndicator,
  List: TabsList,
  Root: TabsRoot,
  RootProvider: TabsRootProvider,
  Trigger: TabsTrigger,
} as const;
