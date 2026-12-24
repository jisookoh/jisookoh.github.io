'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseCollapsibleContent,
  BaseCollapsibleContext,
  BaseCollapsibleIndicator,
  BaseCollapsibleRoot,
  BaseCollapsibleRootProvider,
  BaseCollapsibleTrigger,
} from './base-collapsible';
import { CollapsibleStyleProvider, useCollapsibleStyles } from './collapsible.context';
import { collapsibleRecipe } from './collapsible.recipe';
import type {
  CollapsibleContentProps,
  CollapsibleIndicatorProps,
  CollapsibleRootProps,
  CollapsibleRootProviderProps,
  CollapsibleTriggerProps,
} from './collapsible.types';

export const CollapsibleRoot = forwardRef<HTMLDivElement, CollapsibleRootProps>(
  function CollapsibleRoot({ className, size, variant, ...rootProps }, ref) {
    const styles = collapsibleRecipe({ size, variant });

    return (
      <CollapsibleStyleProvider value={styles}>
        <BaseCollapsibleRoot
          {...rootProps}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </CollapsibleStyleProvider>
    );
  },
);
CollapsibleRoot.displayName = 'Collapsible.Root';

export const CollapsibleRootProvider = forwardRef<HTMLDivElement, CollapsibleRootProviderProps>(
  function CollapsibleRootProvider({ className, size, variant, ...rootProviderProps }, ref) {
    const styles = collapsibleRecipe({ size, variant });

    return (
      <CollapsibleStyleProvider value={styles}>
        <BaseCollapsibleRootProvider
          {...rootProviderProps}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </CollapsibleStyleProvider>
    );
  },
);
CollapsibleRootProvider.displayName = 'Collapsible.RootProvider';

export const CollapsibleTrigger = forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  function CollapsibleTrigger({ className, ...triggerProps }, ref) {
    const styles = useCollapsibleStyles();

    return (
      <BaseCollapsibleTrigger
        {...triggerProps}
        ref={ref}
        className={mergeClassNames(styles.trigger, className)}
      />
    );
  },
);
CollapsibleTrigger.displayName = 'Collapsible.Trigger';

export const CollapsibleIndicator = forwardRef<HTMLDivElement, CollapsibleIndicatorProps>(
  function CollapsibleIndicator({ className, ...indicatorProps }, ref) {
    const styles = useCollapsibleStyles();

    return (
      <BaseCollapsibleIndicator
        {...indicatorProps}
        ref={ref}
        className={mergeClassNames(styles.indicator, className)}
      />
    );
  },
);
CollapsibleIndicator.displayName = 'Collapsible.Indicator';

export const CollapsibleContent = forwardRef<HTMLDivElement, CollapsibleContentProps>(
  function CollapsibleContent({ className, ...contentProps }, ref) {
    const styles = useCollapsibleStyles();

    return (
      <BaseCollapsibleContent
        {...contentProps}
        ref={ref}
        className={mergeClassNames(styles.content, className)}
      />
    );
  },
);
CollapsibleContent.displayName = 'Collapsible.Content';

export const CollapsibleContext = BaseCollapsibleContext;

export const Collapsible = {
  Content: CollapsibleContent,
  Context: CollapsibleContext,
  Indicator: CollapsibleIndicator,
  Root: CollapsibleRoot,
  RootProvider: CollapsibleRootProvider,
  Trigger: CollapsibleTrigger,
} as const;
