'use client';

export {
  Accordion,
  AccordionContext,
  AccordionItem,
  AccordionItemContent,
  AccordionItemContext,
  AccordionItemIndicator,
  AccordionItemTrigger,
  AccordionRoot,
  AccordionRootProvider,
} from './accordion';
export { useAccordion, useAccordionContext, useAccordionItemContext } from './base-accordion';
export { accordionRecipe } from './accordion.recipe';
export type { AccordionVariants } from './accordion.recipe';
export type {
  AccordionContextProps,
  AccordionItemContentProps,
  AccordionItemContextProps,
  AccordionItemIndicatorProps,
  AccordionItemProps,
  AccordionItemTriggerProps,
  AccordionRootProps,
  AccordionRootProviderProps,
} from './accordion.types';
export type {
  AccordionFocusChangeDetails,
  AccordionValueChangeDetails,
  UseAccordionContext,
  UseAccordionItemContext,
  UseAccordionProps,
  UseAccordionReturn,
} from '@ark-ui/react/accordion';
