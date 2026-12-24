'use client';

export {
  Tabs,
  TabsContent,
  TabsContext,
  TabsIndicator,
  TabsList,
  TabsRoot,
  TabsRootProvider,
  TabsTrigger,
} from './tabs';
export { useTabs, useTabsContext } from './base-tabs';
export { tabsRecipe } from './tabs.recipe';
export type { TabsVariants } from './tabs.recipe';
export type {
  TabsContentProps,
  TabsContextProps,
  TabsIndicatorProps,
  TabsListProps,
  TabsRootProps,
  TabsRootProviderProps,
  TabsTriggerProps,
} from './tabs.types';
export type {
  TabsFocusChangeDetails,
  TabsValueChangeDetails,
  UseTabsContext,
  UseTabsProps,
  UseTabsReturn,
} from '@ark-ui/react/tabs';
