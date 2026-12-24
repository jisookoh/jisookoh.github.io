import type {
  TreeNode,
  TreeViewBranchContentProps as ArkTreeViewBranchContentProps,
  TreeViewBranchControlProps as ArkTreeViewBranchControlProps,
  TreeViewBranchIndentGuideProps as ArkTreeViewBranchIndentGuideProps,
  TreeViewBranchIndicatorProps as ArkTreeViewBranchIndicatorProps,
  TreeViewBranchProps as ArkTreeViewBranchProps,
  TreeViewBranchTextProps as ArkTreeViewBranchTextProps,
  TreeViewBranchTriggerProps as ArkTreeViewBranchTriggerProps,
  TreeViewContextProps as ArkTreeViewContextProps,
  TreeViewItemIndicatorProps as ArkTreeViewItemIndicatorProps,
  TreeViewItemProps as ArkTreeViewItemProps,
  TreeViewItemTextProps as ArkTreeViewItemTextProps,
  TreeViewLabelProps as ArkTreeViewLabelProps,
  TreeViewNodeCheckboxIndicatorProps as ArkTreeViewNodeCheckboxIndicatorProps,
  TreeViewNodeCheckboxProps as ArkTreeViewNodeCheckboxProps,
  TreeViewNodeContextProps as ArkTreeViewNodeContextProps,
  TreeViewNodeProviderProps as ArkTreeViewNodeProviderProps,
  TreeViewNodeRenameInputProps as ArkTreeViewNodeRenameInputProps,
  TreeViewRootProps as ArkTreeViewRootProps,
  TreeViewRootProviderProps as ArkTreeViewRootProviderProps,
  TreeViewTreeProps as ArkTreeViewTreeProps,
} from '@ark-ui/react/tree-view';
import type { ReactElement, RefAttributes } from 'react';

import type { StyledPrimitiveProps } from '../../internal';
import type { TreeViewVariants } from './tree-view.recipe';

export type TreeViewRootProps<T extends TreeNode = TreeNode> = StyledPrimitiveProps<
  ArkTreeViewRootProps<T>,
  TreeViewVariants
>;
export type TreeViewRootProviderProps<T extends TreeNode = TreeNode> = StyledPrimitiveProps<
  ArkTreeViewRootProviderProps<T>,
  TreeViewVariants
>;
export type TreeViewLabelProps = StyledPrimitiveProps<ArkTreeViewLabelProps>;
export type TreeViewTreeProps = StyledPrimitiveProps<ArkTreeViewTreeProps>;
export type TreeViewBranchProps = StyledPrimitiveProps<ArkTreeViewBranchProps>;
export type TreeViewBranchControlProps = StyledPrimitiveProps<ArkTreeViewBranchControlProps>;
export type TreeViewBranchTriggerProps = StyledPrimitiveProps<ArkTreeViewBranchTriggerProps>;
export type TreeViewBranchIndicatorProps = StyledPrimitiveProps<ArkTreeViewBranchIndicatorProps>;
export type TreeViewBranchTextProps = StyledPrimitiveProps<ArkTreeViewBranchTextProps>;
export type TreeViewBranchContentProps = StyledPrimitiveProps<ArkTreeViewBranchContentProps>;
export type TreeViewBranchIndentGuideProps =
  StyledPrimitiveProps<ArkTreeViewBranchIndentGuideProps>;
export type TreeViewItemProps = StyledPrimitiveProps<ArkTreeViewItemProps>;
export type TreeViewItemTextProps = StyledPrimitiveProps<ArkTreeViewItemTextProps>;
export type TreeViewItemIndicatorProps = StyledPrimitiveProps<ArkTreeViewItemIndicatorProps>;
export type TreeViewNodeCheckboxProps = StyledPrimitiveProps<ArkTreeViewNodeCheckboxProps>;
export type TreeViewNodeCheckboxIndicatorProps =
  StyledPrimitiveProps<ArkTreeViewNodeCheckboxIndicatorProps>;
export type TreeViewNodeRenameInputProps = StyledPrimitiveProps<ArkTreeViewNodeRenameInputProps>;
export type TreeViewNodeProviderProps<T extends TreeNode = TreeNode> =
  ArkTreeViewNodeProviderProps<T>;
export type TreeViewContextProps<T extends TreeNode = TreeNode> = ArkTreeViewContextProps<T>;
export type TreeViewNodeContextProps = ArkTreeViewNodeContextProps;

export interface TreeViewRootComponent {
  <T extends TreeNode>(props: TreeViewRootProps<T> & RefAttributes<HTMLDivElement>): ReactElement;
  displayName?: string | undefined;
}

export interface TreeViewRootProviderComponent {
  <T extends TreeNode>(
    props: TreeViewRootProviderProps<T> & RefAttributes<HTMLDivElement>,
  ): ReactElement;
  displayName?: string | undefined;
}
