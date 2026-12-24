'use client';

import { createComponentStyleContext } from '../../internal';
import { pinInputRecipe } from './pin-input.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof pinInputRecipe>>({
  componentName: 'PinInput',
});

export const PinInputStyleProvider = styleContext.Provider;
export const usePinInputStyles = styleContext.useStyles;
