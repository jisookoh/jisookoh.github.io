'use client';

import { createComponentStyleContext } from '../../internal';
import { splitterRecipe } from './splitter.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof splitterRecipe>>({
  componentName: 'Splitter',
});

export const SplitterStyleProvider = styleContext.Provider;
export const useSplitterStyles = styleContext.useStyles;
