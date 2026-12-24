'use client';

import { createComponentStyleContext } from '../../internal';
import { tocRecipe } from './toc.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof tocRecipe>>({
  componentName: 'Toc',
});

export const TocStyleProvider = styleContext.Provider;
export const useTocStyles = styleContext.useStyles;
