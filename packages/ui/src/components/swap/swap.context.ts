'use client';

import { createComponentStyleContext } from '../../internal';
import { swapRecipe } from './swap.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof swapRecipe>>({
  componentName: 'Swap',
});

export const SwapStyleProvider = styleContext.Provider;
export const useSwapStyles = styleContext.useStyles;
