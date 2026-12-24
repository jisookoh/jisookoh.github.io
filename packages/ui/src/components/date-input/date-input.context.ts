'use client';

import { createComponentStyleContext } from '../../internal';
import { dateInputRecipe } from './date-input.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof dateInputRecipe>>({
  componentName: 'DateInput',
});

export const DateInputStyleProvider = styleContext.Provider;
export const useDateInputStyles = styleContext.useStyles;
