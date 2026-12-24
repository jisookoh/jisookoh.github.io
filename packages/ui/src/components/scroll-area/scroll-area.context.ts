'use client';

import { createComponentStyleContext } from '../../internal';
import { scrollAreaRecipe } from './scroll-area.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof scrollAreaRecipe>>({
  componentName: 'ScrollArea',
});

export const ScrollAreaStyleProvider = styleContext.Provider;
export const useScrollAreaStyles = styleContext.useStyles;
