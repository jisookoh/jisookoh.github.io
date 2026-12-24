'use client';

export {
  Collapsible,
  CollapsibleContent,
  CollapsibleContext,
  CollapsibleIndicator,
  CollapsibleRoot,
  CollapsibleRootProvider,
  CollapsibleTrigger,
} from './collapsible';
export { useCollapsible, useCollapsibleContext } from './base-collapsible';
export { collapsibleRecipe } from './collapsible.recipe';
export type { CollapsibleVariants } from './collapsible.recipe';
export type {
  CollapsibleContentProps,
  CollapsibleContextProps,
  CollapsibleIndicatorProps,
  CollapsibleRootProps,
  CollapsibleRootProviderProps,
  CollapsibleTriggerProps,
} from './collapsible.types';
export type {
  CollapsibleOpenChangeDetails,
  UseCollapsibleContext,
  UseCollapsibleProps,
  UseCollapsibleReturn,
} from '@ark-ui/react/collapsible';
