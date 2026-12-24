'use client';

import { createComponentStyleContext } from '../../internal';
import { collapsibleRecipe } from './collapsible.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof collapsibleRecipe>>({
  componentName: 'Collapsible',
});

export const CollapsibleStyleProvider = styleContext.Provider;
export const useCollapsibleStyles = styleContext.useStyles;
