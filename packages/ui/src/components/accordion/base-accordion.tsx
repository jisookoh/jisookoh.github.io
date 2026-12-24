'use client';

import {
  Accordion as ArkAccordion,
  useAccordion,
  useAccordionContext,
  useAccordionItemContext,
} from '@ark-ui/react/accordion';

export const BaseAccordionRoot = ArkAccordion.Root;
export const BaseAccordionRootProvider = ArkAccordion.RootProvider;
export const BaseAccordionItem = ArkAccordion.Item;
export const BaseAccordionItemTrigger = ArkAccordion.ItemTrigger;
export const BaseAccordionItemIndicator = ArkAccordion.ItemIndicator;
export const BaseAccordionItemContent = ArkAccordion.ItemContent;
export const BaseAccordionContext = ArkAccordion.Context;
export const BaseAccordionItemContext = ArkAccordion.ItemContext;

export { useAccordion, useAccordionContext, useAccordionItemContext };
