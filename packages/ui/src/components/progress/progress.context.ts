'use client';

import { createComponentStyleContext } from '../../internal';
import { progressRecipe } from './progress.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof progressRecipe>>({
  componentName: 'Progress',
});

export const ProgressStyleProvider = styleContext.Provider;
export const useProgressStyles = styleContext.useStyles;
