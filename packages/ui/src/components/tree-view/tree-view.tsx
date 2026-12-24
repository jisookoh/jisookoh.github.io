'use client';

import type { TreeNode } from '@ark-ui/react/tree-view';
import { forwardRef } from 'react';
import type { Ref } from 'react';

import { mergeClassNames } from '../../internal';
import {
  BaseTreeViewBranch,
  BaseTreeViewBranchContent,
  BaseTreeViewBranchControl,
  BaseTreeViewBranchIndentGuide,
  BaseTreeViewBranchIndicator,
  BaseTreeViewBranchText,
  BaseTreeViewBranchTrigger,
  BaseTreeViewContext,
  BaseTreeViewItem,
  BaseTreeViewItemIndicator,
  BaseTreeViewItemText,
  BaseTreeViewLabel,
  BaseTreeViewNodeCheckbox,
  BaseTreeViewNodeCheckboxIndicator,
  BaseTreeViewNodeContext,
  BaseTreeViewNodeProvider,
  BaseTreeViewNodeRenameInput,
  BaseTreeViewRoot,
  BaseTreeViewRootProvider,
  BaseTreeViewTree,
} from './base-tree-view';
import { TreeViewStyleProvider, useTreeViewStyles } from './tree-view.context';
import { treeViewRecipe } from './tree-view.recipe';
import type {
  TreeViewBranchContentProps,
  TreeViewBranchControlProps,
  TreeViewBranchIndentGuideProps,
  TreeViewBranchIndicatorProps,
  TreeViewBranchProps,
  TreeViewBranchTextProps,
  TreeViewBranchTriggerProps,
  TreeViewItemIndicatorProps,
  TreeViewItemProps,
  TreeViewItemTextProps,
  TreeViewLabelProps,
  TreeViewNodeCheckboxIndicatorProps,
  TreeViewNodeCheckboxProps,
  TreeViewNodeProviderProps,
  TreeViewNodeRenameInputProps,
  TreeViewRootComponent,
  TreeViewRootProps,
  TreeViewRootProviderComponent,
  TreeViewRootProviderProps,
  TreeViewTreeProps,
} from './tree-view.types';

export const TreeViewRoot = (<T extends TreeNode>({
  className,
  size,
  variant,
  ref,
  ...props
}: TreeViewRootProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = treeViewRecipe({ size, variant });
  return (
    <TreeViewStyleProvider value={styles}>
      <BaseTreeViewRoot {...props} ref={ref} className={mergeClassNames(styles.root, className)} />
    </TreeViewStyleProvider>
  );
}) as TreeViewRootComponent;
TreeViewRoot.displayName = 'TreeView.Root';

export const TreeViewRootProvider = (<T extends TreeNode>({
  className,
  size,
  variant,
  ref,
  ...props
}: TreeViewRootProviderProps<T> & { ref?: Ref<HTMLDivElement> }) => {
  const styles = treeViewRecipe({ size, variant });
  return (
    <TreeViewStyleProvider value={styles}>
      <BaseTreeViewRootProvider
        {...props}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </TreeViewStyleProvider>
  );
}) as TreeViewRootProviderComponent;
TreeViewRootProvider.displayName = 'TreeView.RootProvider';

export const TreeViewLabel = forwardRef<HTMLHeadingElement, TreeViewLabelProps>(
  function TreeViewLabel({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewLabel
        {...props}
        ref={ref}
        className={mergeClassNames(styles.label, className)}
      />
    );
  },
);
TreeViewLabel.displayName = 'TreeView.Label';

export const TreeViewTree = forwardRef<HTMLDivElement, TreeViewTreeProps>(function TreeViewTree(
  { className, ...props },
  ref,
) {
  const styles = useTreeViewStyles();
  return (
    <BaseTreeViewTree {...props} ref={ref} className={mergeClassNames(styles.tree, className)} />
  );
});
TreeViewTree.displayName = 'TreeView.Tree';

export const TreeViewBranch = forwardRef<HTMLDivElement, TreeViewBranchProps>(
  function TreeViewBranch({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewBranch
        {...props}
        ref={ref}
        className={mergeClassNames(styles.branch, className)}
      />
    );
  },
);
TreeViewBranch.displayName = 'TreeView.Branch';

export const TreeViewBranchControl = forwardRef<HTMLDivElement, TreeViewBranchControlProps>(
  function TreeViewBranchControl({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewBranchControl
        {...props}
        ref={ref}
        className={mergeClassNames(styles.branchControl, className)}
      />
    );
  },
);
TreeViewBranchControl.displayName = 'TreeView.BranchControl';

export const TreeViewBranchTrigger = forwardRef<HTMLDivElement, TreeViewBranchTriggerProps>(
  function TreeViewBranchTrigger({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewBranchTrigger
        {...props}
        ref={ref}
        className={mergeClassNames(styles.branchTrigger, className)}
      />
    );
  },
);
TreeViewBranchTrigger.displayName = 'TreeView.BranchTrigger';

export const TreeViewBranchIndicator = forwardRef<HTMLDivElement, TreeViewBranchIndicatorProps>(
  function TreeViewBranchIndicator({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewBranchIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(styles.branchIndicator, className)}
      />
    );
  },
);
TreeViewBranchIndicator.displayName = 'TreeView.BranchIndicator';

export const TreeViewBranchText = forwardRef<HTMLSpanElement, TreeViewBranchTextProps>(
  function TreeViewBranchText({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewBranchText
        {...props}
        ref={ref}
        className={mergeClassNames(styles.branchText, className)}
      />
    );
  },
);
TreeViewBranchText.displayName = 'TreeView.BranchText';

export const TreeViewBranchContent = forwardRef<HTMLDivElement, TreeViewBranchContentProps>(
  function TreeViewBranchContent({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewBranchContent
        {...props}
        ref={ref}
        className={mergeClassNames(styles.branchContent, className)}
      />
    );
  },
);
TreeViewBranchContent.displayName = 'TreeView.BranchContent';

export const TreeViewBranchIndentGuide = forwardRef<HTMLDivElement, TreeViewBranchIndentGuideProps>(
  function TreeViewBranchIndentGuide({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewBranchIndentGuide
        {...props}
        ref={ref}
        className={mergeClassNames(styles.branchIndentGuide, className)}
      />
    );
  },
);
TreeViewBranchIndentGuide.displayName = 'TreeView.BranchIndentGuide';

export const TreeViewItem = forwardRef<HTMLDivElement, TreeViewItemProps>(function TreeViewItem(
  { className, ...props },
  ref,
) {
  const styles = useTreeViewStyles();
  return (
    <BaseTreeViewItem {...props} ref={ref} className={mergeClassNames(styles.item, className)} />
  );
});
TreeViewItem.displayName = 'TreeView.Item';

export const TreeViewItemText = forwardRef<HTMLSpanElement, TreeViewItemTextProps>(
  function TreeViewItemText({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewItemText
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemText, className)}
      />
    );
  },
);
TreeViewItemText.displayName = 'TreeView.ItemText';

export const TreeViewItemIndicator = forwardRef<HTMLDivElement, TreeViewItemIndicatorProps>(
  function TreeViewItemIndicator({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewItemIndicator
        {...props}
        ref={ref}
        className={mergeClassNames(styles.itemIndicator, className)}
      />
    );
  },
);
TreeViewItemIndicator.displayName = 'TreeView.ItemIndicator';

export const TreeViewNodeCheckbox = forwardRef<HTMLSpanElement, TreeViewNodeCheckboxProps>(
  function TreeViewNodeCheckbox({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewNodeCheckbox
        {...props}
        ref={ref}
        className={mergeClassNames(styles.nodeCheckbox, className)}
      />
    );
  },
);
TreeViewNodeCheckbox.displayName = 'TreeView.NodeCheckbox';

export function TreeViewNodeCheckboxIndicator({
  className,
  ...props
}: TreeViewNodeCheckboxIndicatorProps) {
  const styles = useTreeViewStyles();
  return (
    <BaseTreeViewNodeCheckboxIndicator
      {...props}
      className={mergeClassNames(styles.nodeCheckboxIndicator, className)}
    />
  );
}
TreeViewNodeCheckboxIndicator.displayName = 'TreeView.NodeCheckboxIndicator';

export const TreeViewNodeRenameInput = forwardRef<HTMLInputElement, TreeViewNodeRenameInputProps>(
  function TreeViewNodeRenameInput({ className, ...props }, ref) {
    const styles = useTreeViewStyles();
    return (
      <BaseTreeViewNodeRenameInput
        {...props}
        ref={ref}
        className={mergeClassNames(styles.nodeRenameInput, className)}
      />
    );
  },
);
TreeViewNodeRenameInput.displayName = 'TreeView.NodeRenameInput';

export function TreeViewNodeProvider<T extends TreeNode>(props: TreeViewNodeProviderProps<T>) {
  return <BaseTreeViewNodeProvider {...props} />;
}
TreeViewNodeProvider.displayName = 'TreeView.NodeProvider';

export const TreeViewContext = BaseTreeViewContext;
export const TreeViewNodeContext = BaseTreeViewNodeContext;

export const TreeView = {
  Branch: TreeViewBranch,
  BranchContent: TreeViewBranchContent,
  BranchControl: TreeViewBranchControl,
  BranchIndentGuide: TreeViewBranchIndentGuide,
  BranchIndicator: TreeViewBranchIndicator,
  BranchText: TreeViewBranchText,
  BranchTrigger: TreeViewBranchTrigger,
  Context: TreeViewContext,
  Item: TreeViewItem,
  ItemIndicator: TreeViewItemIndicator,
  ItemText: TreeViewItemText,
  Label: TreeViewLabel,
  NodeCheckbox: TreeViewNodeCheckbox,
  NodeCheckboxIndicator: TreeViewNodeCheckboxIndicator,
  NodeContext: TreeViewNodeContext,
  NodeProvider: TreeViewNodeProvider,
  NodeRenameInput: TreeViewNodeRenameInput,
  Root: TreeViewRoot,
  RootProvider: TreeViewRootProvider,
  Tree: TreeViewTree,
} as const;
