import type {
  CollapsibleContentProps as ArkCollapsibleContentProps,
  CollapsibleContextProps as ArkCollapsibleContextProps,
  CollapsibleIndicatorProps as ArkCollapsibleIndicatorProps,
  CollapsibleRootProps as ArkCollapsibleRootProps,
  CollapsibleRootProviderProps as ArkCollapsibleRootProviderProps,
  CollapsibleTriggerProps as ArkCollapsibleTriggerProps,
} from '@ark-ui/react/collapsible';

import type { StyledPrimitiveProps } from '../../internal';
import type { CollapsibleVariants } from './collapsible.recipe';

export type CollapsibleRootProps = StyledPrimitiveProps<
  ArkCollapsibleRootProps,
  CollapsibleVariants
>;
export type CollapsibleRootProviderProps = StyledPrimitiveProps<
  ArkCollapsibleRootProviderProps,
  CollapsibleVariants
>;
export type CollapsibleTriggerProps = StyledPrimitiveProps<ArkCollapsibleTriggerProps>;
export type CollapsibleIndicatorProps = StyledPrimitiveProps<ArkCollapsibleIndicatorProps>;
export type CollapsibleContentProps = StyledPrimitiveProps<ArkCollapsibleContentProps>;
export type CollapsibleContextProps = ArkCollapsibleContextProps;
