'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BaseToggleGroupContext,
  BaseToggleGroupItem,
  BaseToggleGroupRoot,
  BaseToggleGroupRootProvider,
} from './base-toggle-group';
import { ToggleGroupStyleProvider, useToggleGroupStyles } from './toggle-group.context';
import { toggleGroupRecipe } from './toggle-group.recipe';
import type {
  ToggleGroupItemProps,
  ToggleGroupRootProps,
  ToggleGroupRootProviderProps,
} from './toggle-group.types';

export const ToggleGroupRoot = forwardRef<HTMLDivElement, ToggleGroupRootProps>(
  function ToggleGroupRoot({ className, size, ...props }, ref) {
    const s = toggleGroupRecipe({ size });

    return (
      <ToggleGroupStyleProvider value={s}>
        <BaseToggleGroupRoot {...props} ref={ref} className={mergeClassNames(s.root, className)} />
      </ToggleGroupStyleProvider>
    );
  },
);
ToggleGroupRoot.displayName = 'ToggleGroup.Root';

export const ToggleGroupRootProvider = forwardRef<HTMLDivElement, ToggleGroupRootProviderProps>(
  function ToggleGroupRootProvider({ className, size, ...props }, ref) {
    const s = toggleGroupRecipe({ size });

    return (
      <ToggleGroupStyleProvider value={s}>
        <BaseToggleGroupRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(s.root, className)}
        />
      </ToggleGroupStyleProvider>
    );
  },
);
ToggleGroupRootProvider.displayName = 'ToggleGroup.RootProvider';

export const ToggleGroupItem = forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  function ToggleGroupItem({ className, ...props }, ref) {
    const s = useToggleGroupStyles();

    return (
      <BaseToggleGroupItem {...props} ref={ref} className={mergeClassNames(s.item, className)} />
    );
  },
);
ToggleGroupItem.displayName = 'ToggleGroup.Item';

export const ToggleGroupContext = BaseToggleGroupContext;
export const ToggleGroup = {
  Context: ToggleGroupContext,
  Item: ToggleGroupItem,
  Root: ToggleGroupRoot,
  RootProvider: ToggleGroupRootProvider,
} as const;
