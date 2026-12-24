'use client';

import { createComponentStyleContext } from '../../internal';
import { fieldRecipe } from './field.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof fieldRecipe>>({
  componentName: 'Field',
});

export const FieldStyleProvider = styleContext.Provider;
export const useFieldStyles = styleContext.useStyles;
