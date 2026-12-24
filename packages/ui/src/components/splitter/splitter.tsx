'use client';

import { forwardRef } from 'react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

import { createStyledPart, mergeClassNames } from '../../internal';
import * as Base from './base-splitter';
import { SplitterStyleProvider, useSplitterStyles } from './splitter.context';
import { splitterRecipe } from './splitter.recipe';
import type * as Types from './splitter.types';

export const SplitterRoot = forwardRef<HTMLDivElement, Types.SplitterRootProps>(
  function SplitterRoot({ className, density, variant, ...props }, ref) {
    const styles = splitterRecipe({ density, variant });
    return (
      <SplitterStyleProvider value={styles}>
        <Base.BaseSplitterRoot
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </SplitterStyleProvider>
    );
  },
);
SplitterRoot.displayName = 'Splitter.Root';

export const SplitterRootProvider = forwardRef<HTMLDivElement, Types.SplitterRootProviderProps>(
  function SplitterRootProvider({ className, density, variant, ...props }, ref) {
    const styles = splitterRecipe({ density, variant });
    return (
      <SplitterStyleProvider value={styles}>
        <Base.BaseSplitterRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </SplitterStyleProvider>
    );
  },
);
SplitterRootProvider.displayName = 'Splitter.RootProvider';

function styledPart<
  TElement extends HTMLElement,
  TProps extends { className?: string | undefined },
  TSlot extends keyof ReturnType<typeof splitterRecipe>,
>(
  component: ForwardRefExoticComponent<TProps & RefAttributes<TElement>>,
  slot: TSlot,
  displayName: string,
) {
  return createStyledPart(
    component,
    useSplitterStyles as () => Record<TSlot, string>,
    slot,
    displayName,
  );
}

export const SplitterPanel = styledPart(Base.BaseSplitterPanel, 'panel', 'Splitter.Panel');
export const SplitterResizeTrigger = styledPart(
  Base.BaseSplitterResizeTrigger,
  'resizeTrigger',
  'Splitter.ResizeTrigger',
);
export const SplitterResizeTriggerIndicator = styledPart(
  Base.BaseSplitterResizeTriggerIndicator,
  'resizeTriggerIndicator',
  'Splitter.ResizeTriggerIndicator',
);
export const SplitterContext = Base.BaseSplitterContext;

export const Splitter = {
  Context: SplitterContext,
  Panel: SplitterPanel,
  ResizeTrigger: SplitterResizeTrigger,
  ResizeTriggerIndicator: SplitterResizeTriggerIndicator,
  Root: SplitterRoot,
  RootProvider: SplitterRootProvider,
} as const;
