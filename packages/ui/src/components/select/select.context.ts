'use client';

import { createComponentStyleContext } from '../../internal';
import { selectRecipe } from './select.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof selectRecipe>>({
  componentName: 'Select',
});

export const SelectStyleProvider = styleContext.Provider;
export const useSelectStyles = styleContext.useStyles;
