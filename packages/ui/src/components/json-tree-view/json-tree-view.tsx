'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import * as Base from './base-json-tree-view';
import { JsonTreeViewStyleProvider, useJsonTreeViewStyles } from './json-tree-view.context';
import { jsonTreeViewRecipe } from './json-tree-view.recipe';
import type * as Types from './json-tree-view.types';

export const JsonTreeViewRoot = forwardRef<HTMLDivElement, Types.JsonTreeViewRootProps>(
  function JsonTreeViewRoot({ className, size, variant, ...props }, ref) {
    const styles = jsonTreeViewRecipe({ size, variant });
    return (
      <JsonTreeViewStyleProvider value={styles}>
        <Base.BaseJsonTreeViewRoot
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </JsonTreeViewStyleProvider>
    );
  },
);
JsonTreeViewRoot.displayName = 'JsonTreeView.Root';

export const JsonTreeViewRootProvider = forwardRef<
  HTMLDivElement,
  Types.JsonTreeViewRootProviderProps
>(function JsonTreeViewRootProvider({ className, size, variant, ...props }, ref) {
  const styles = jsonTreeViewRecipe({ size, variant });
  return (
    <JsonTreeViewStyleProvider value={styles}>
      <Base.BaseJsonTreeViewRootProvider
        {...props}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </JsonTreeViewStyleProvider>
  );
});
JsonTreeViewRootProvider.displayName = 'JsonTreeView.RootProvider';

export const JsonTreeViewTree = forwardRef<HTMLDivElement, Types.JsonTreeViewTreeProps>(
  function JsonTreeViewTree({ className, ...props }, ref) {
    const styles = useJsonTreeViewStyles();
    return (
      <Base.BaseJsonTreeViewTree
        {...props}
        ref={ref}
        className={mergeClassNames(styles.tree, className)}
      />
    );
  },
);
JsonTreeViewTree.displayName = 'JsonTreeView.Tree';

export const JsonTreeView = {
  Root: JsonTreeViewRoot,
  RootProvider: JsonTreeViewRootProvider,
  Tree: JsonTreeViewTree,
} as const;
