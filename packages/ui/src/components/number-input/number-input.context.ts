'use client';

import { createComponentStyleContext } from '../../internal';
import { numberInputRecipe } from './number-input.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof numberInputRecipe>>({
  componentName: 'NumberInput',
});

export const NumberInputStyleProvider = styleContext.Provider;
export const useNumberInputStyles = styleContext.useStyles;
