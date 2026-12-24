'use client';

import { createComponentStyleContext } from '../../internal';
import { jsonTreeViewRecipe } from './json-tree-view.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof jsonTreeViewRecipe>>({
  componentName: 'JsonTreeView',
});

export const JsonTreeViewStyleProvider = styleContext.Provider;
export const useJsonTreeViewStyles = styleContext.useStyles;
