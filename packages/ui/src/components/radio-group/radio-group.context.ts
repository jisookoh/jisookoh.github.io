'use client';

import { createComponentStyleContext } from '../../internal';
import { radioGroupRecipe } from './radio-group.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof radioGroupRecipe>>({
  componentName: 'RadioGroup',
});

export const RadioGroupStyleProvider = styleContext.Provider;
export const useRadioGroupStyles = styleContext.useStyles;
