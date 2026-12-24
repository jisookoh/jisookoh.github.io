'use client';

import {
  Collapsible as ArkCollapsible,
  useCollapsible,
  useCollapsibleContext,
} from '@ark-ui/react/collapsible';

export const BaseCollapsibleRoot = ArkCollapsible.Root;
export const BaseCollapsibleRootProvider = ArkCollapsible.RootProvider;
export const BaseCollapsibleTrigger = ArkCollapsible.Trigger;
export const BaseCollapsibleIndicator = ArkCollapsible.Indicator;
export const BaseCollapsibleContent = ArkCollapsible.Content;
export const BaseCollapsibleContext = ArkCollapsible.Context;

export { useCollapsible, useCollapsibleContext };
