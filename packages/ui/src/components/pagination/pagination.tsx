'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BasePaginationContext,
  BasePaginationEllipsis,
  BasePaginationFirstTrigger,
  BasePaginationItem,
  BasePaginationLastTrigger,
  BasePaginationNextTrigger,
  BasePaginationPrevTrigger,
  BasePaginationRoot,
  BasePaginationRootProvider,
} from './base-pagination';
import { PaginationStyleProvider, usePaginationStyles } from './pagination.context';
import { paginationRecipe } from './pagination.recipe';
import type {
  PaginationEllipsisProps,
  PaginationFirstTriggerProps,
  PaginationItemProps,
  PaginationLastTriggerProps,
  PaginationNextTriggerProps,
  PaginationPrevTriggerProps,
  PaginationRootProps,
  PaginationRootProviderProps,
} from './pagination.types';

export const PaginationRoot = forwardRef<HTMLElement, PaginationRootProps>(function PaginationRoot(
  { className, size, variant, ...rootProps },
  ref,
) {
  const styles = paginationRecipe({ size, variant });

  return (
    <PaginationStyleProvider value={styles}>
      <BasePaginationRoot
        {...rootProps}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </PaginationStyleProvider>
  );
});
PaginationRoot.displayName = 'Pagination.Root';

export const PaginationRootProvider = forwardRef<HTMLElement, PaginationRootProviderProps>(
  function PaginationRootProvider({ className, size, variant, ...rootProviderProps }, ref) {
    const styles = paginationRecipe({ size, variant });

    return (
      <PaginationStyleProvider value={styles}>
        <BasePaginationRootProvider
          {...rootProviderProps}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </PaginationStyleProvider>
    );
  },
);
PaginationRootProvider.displayName = 'Pagination.RootProvider';

export const PaginationItem = forwardRef<HTMLButtonElement, PaginationItemProps>(
  function PaginationItem({ className, ...itemProps }, ref) {
    const styles = usePaginationStyles();

    return (
      <BasePaginationItem
        {...itemProps}
        ref={ref}
        className={mergeClassNames(styles.item, className)}
      />
    );
  },
);
PaginationItem.displayName = 'Pagination.Item';

export const PaginationEllipsis = forwardRef<HTMLDivElement, PaginationEllipsisProps>(
  function PaginationEllipsis({ className, ...ellipsisProps }, ref) {
    const styles = usePaginationStyles();

    return (
      <BasePaginationEllipsis
        {...ellipsisProps}
        ref={ref}
        className={mergeClassNames(styles.ellipsis, className)}
      />
    );
  },
);
PaginationEllipsis.displayName = 'Pagination.Ellipsis';

export const PaginationFirstTrigger = forwardRef<HTMLButtonElement, PaginationFirstTriggerProps>(
  function PaginationFirstTrigger({ className, ...firstTriggerProps }, ref) {
    const styles = usePaginationStyles();

    return (
      <BasePaginationFirstTrigger
        {...firstTriggerProps}
        ref={ref}
        className={mergeClassNames(styles.firstTrigger, styles.item, className)}
      />
    );
  },
);
PaginationFirstTrigger.displayName = 'Pagination.FirstTrigger';

export const PaginationPrevTrigger = forwardRef<HTMLButtonElement, PaginationPrevTriggerProps>(
  function PaginationPrevTrigger({ className, ...prevTriggerProps }, ref) {
    const styles = usePaginationStyles();

    return (
      <BasePaginationPrevTrigger
        {...prevTriggerProps}
        ref={ref}
        className={mergeClassNames(styles.prevTrigger, styles.item, className)}
      />
    );
  },
);
PaginationPrevTrigger.displayName = 'Pagination.PrevTrigger';

export const PaginationNextTrigger = forwardRef<HTMLButtonElement, PaginationNextTriggerProps>(
  function PaginationNextTrigger({ className, ...nextTriggerProps }, ref) {
    const styles = usePaginationStyles();

    return (
      <BasePaginationNextTrigger
        {...nextTriggerProps}
        ref={ref}
        className={mergeClassNames(styles.nextTrigger, styles.item, className)}
      />
    );
  },
);
PaginationNextTrigger.displayName = 'Pagination.NextTrigger';

export const PaginationLastTrigger = forwardRef<HTMLButtonElement, PaginationLastTriggerProps>(
  function PaginationLastTrigger({ className, ...lastTriggerProps }, ref) {
    const styles = usePaginationStyles();

    return (
      <BasePaginationLastTrigger
        {...lastTriggerProps}
        ref={ref}
        className={mergeClassNames(styles.lastTrigger, styles.item, className)}
      />
    );
  },
);
PaginationLastTrigger.displayName = 'Pagination.LastTrigger';

export const PaginationContext = BasePaginationContext;

export const Pagination = {
  Context: PaginationContext,
  Ellipsis: PaginationEllipsis,
  FirstTrigger: PaginationFirstTrigger,
  Item: PaginationItem,
  LastTrigger: PaginationLastTrigger,
  NextTrigger: PaginationNextTrigger,
  PrevTrigger: PaginationPrevTrigger,
  Root: PaginationRoot,
  RootProvider: PaginationRootProvider,
} as const;
