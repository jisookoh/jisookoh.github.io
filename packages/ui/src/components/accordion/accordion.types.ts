import type {
  AccordionContextProps as ArkAccordionContextProps,
  AccordionItemContentProps as ArkAccordionItemContentProps,
  AccordionItemContextProps as ArkAccordionItemContextProps,
  AccordionItemIndicatorProps as ArkAccordionItemIndicatorProps,
  AccordionItemProps as ArkAccordionItemProps,
  AccordionItemTriggerProps as ArkAccordionItemTriggerProps,
  AccordionRootProps as ArkAccordionRootProps,
  AccordionRootProviderProps as ArkAccordionRootProviderProps,
} from '@ark-ui/react/accordion';

import type { StyledPrimitiveProps } from '../../internal';
import type { AccordionVariants } from './accordion.recipe';

export type AccordionRootProps = StyledPrimitiveProps<ArkAccordionRootProps, AccordionVariants>;

export type AccordionRootProviderProps = StyledPrimitiveProps<
  ArkAccordionRootProviderProps,
  AccordionVariants
>;

export type AccordionItemProps = StyledPrimitiveProps<ArkAccordionItemProps>;

export type AccordionItemTriggerProps = StyledPrimitiveProps<ArkAccordionItemTriggerProps>;

export type AccordionItemIndicatorProps = StyledPrimitiveProps<ArkAccordionItemIndicatorProps>;

export type AccordionItemContentProps = StyledPrimitiveProps<ArkAccordionItemContentProps>;

export type AccordionContextProps = ArkAccordionContextProps;
export type AccordionItemContextProps = ArkAccordionItemContextProps;
