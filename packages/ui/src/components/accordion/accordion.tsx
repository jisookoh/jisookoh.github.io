'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseAccordionContext,
  BaseAccordionItem,
  BaseAccordionItemContent,
  BaseAccordionItemContext,
  BaseAccordionItemIndicator,
  BaseAccordionItemTrigger,
  BaseAccordionRoot,
  BaseAccordionRootProvider,
} from './base-accordion';
import { AccordionStyleProvider, useAccordionStyles } from './accordion.context';
import { accordionRecipe } from './accordion.recipe';
import type {
  AccordionItemContentProps,
  AccordionItemIndicatorProps,
  AccordionItemProps,
  AccordionItemTriggerProps,
  AccordionRootProps,
  AccordionRootProviderProps,
} from './accordion.types';

export const AccordionRoot = forwardRef<HTMLDivElement, AccordionRootProps>(function AccordionRoot(
  { className, size, variant, ...rootProps },
  ref,
) {
  const styles = accordionRecipe({ size, variant });

  return (
    <AccordionStyleProvider value={styles}>
      <BaseAccordionRoot
        {...rootProps}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </AccordionStyleProvider>
  );
});
AccordionRoot.displayName = 'Accordion.Root';

export const AccordionRootProvider = forwardRef<HTMLDivElement, AccordionRootProviderProps>(
  function AccordionRootProvider({ className, size, variant, ...rootProviderProps }, ref) {
    const styles = accordionRecipe({ size, variant });

    return (
      <AccordionStyleProvider value={styles}>
        <BaseAccordionRootProvider
          {...rootProviderProps}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </AccordionStyleProvider>
    );
  },
);
AccordionRootProvider.displayName = 'Accordion.RootProvider';

export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(function AccordionItem(
  { className, ...itemProps },
  ref,
) {
  const styles = useAccordionStyles();

  return (
    <BaseAccordionItem
      {...itemProps}
      ref={ref}
      className={mergeClassNames(styles.item, className)}
    />
  );
});
AccordionItem.displayName = 'Accordion.Item';

export const AccordionItemTrigger = forwardRef<HTMLButtonElement, AccordionItemTriggerProps>(
  function AccordionItemTrigger({ className, ...triggerProps }, ref) {
    const styles = useAccordionStyles();

    return (
      <BaseAccordionItemTrigger
        {...triggerProps}
        ref={ref}
        className={mergeClassNames(styles.itemTrigger, className)}
      />
    );
  },
);
AccordionItemTrigger.displayName = 'Accordion.ItemTrigger';

export const AccordionItemIndicator = forwardRef<HTMLDivElement, AccordionItemIndicatorProps>(
  function AccordionItemIndicator({ className, ...indicatorProps }, ref) {
    const styles = useAccordionStyles();

    return (
      <BaseAccordionItemIndicator
        {...indicatorProps}
        ref={ref}
        className={mergeClassNames(styles.itemIndicator, className)}
      />
    );
  },
);
AccordionItemIndicator.displayName = 'Accordion.ItemIndicator';

export const AccordionItemContent = forwardRef<HTMLDivElement, AccordionItemContentProps>(
  function AccordionItemContent({ className, ...contentProps }, ref) {
    const styles = useAccordionStyles();

    return (
      <BaseAccordionItemContent
        {...contentProps}
        ref={ref}
        className={mergeClassNames(styles.itemContent, className)}
      />
    );
  },
);
AccordionItemContent.displayName = 'Accordion.ItemContent';

export const AccordionContext = BaseAccordionContext;
export const AccordionItemContext = BaseAccordionItemContext;

export const Accordion = {
  Context: AccordionContext,
  Item: AccordionItem,
  ItemContent: AccordionItemContent,
  ItemContext: AccordionItemContext,
  ItemIndicator: AccordionItemIndicator,
  ItemTrigger: AccordionItemTrigger,
  Root: AccordionRoot,
  RootProvider: AccordionRootProvider,
} as const;
