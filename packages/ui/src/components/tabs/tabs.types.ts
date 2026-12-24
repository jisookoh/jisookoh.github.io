import type {
  TabContentProps as ArkTabsContentProps,
  TabIndicatorProps as ArkTabsIndicatorProps,
  TabListProps as ArkTabsListProps,
  TabsContextProps as ArkTabsContextProps,
  TabsRootProps as ArkTabsRootProps,
  TabsRootProviderProps as ArkTabsRootProviderProps,
  TabTriggerProps as ArkTabsTriggerProps,
} from '@ark-ui/react/tabs';

import type { StyledPrimitiveProps } from '../../internal';
import type { TabsVariants } from './tabs.recipe';

export type TabsRootProps = StyledPrimitiveProps<ArkTabsRootProps, TabsVariants>;

export type TabsRootProviderProps = StyledPrimitiveProps<ArkTabsRootProviderProps, TabsVariants>;

export type TabsListProps = StyledPrimitiveProps<ArkTabsListProps>;

export type TabsTriggerProps = StyledPrimitiveProps<ArkTabsTriggerProps>;

export type TabsContentProps = StyledPrimitiveProps<ArkTabsContentProps>;

export type TabsIndicatorProps = StyledPrimitiveProps<ArkTabsIndicatorProps>;

export type TabsContextProps = ArkTabsContextProps;
