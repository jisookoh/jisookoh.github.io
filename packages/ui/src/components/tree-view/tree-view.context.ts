'use client';

import { createComponentStyleContext } from '../../internal';
import { treeViewRecipe } from './tree-view.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof treeViewRecipe>>({
  componentName: 'TreeView',
});

export const TreeViewStyleProvider = styleContext.Provider;
export const useTreeViewStyles = styleContext.useStyles;
