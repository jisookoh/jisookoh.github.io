'use client';

import { createComponentStyleContext } from '../../internal';
import { fieldsetRecipe } from './fieldset.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof fieldsetRecipe>>({
  componentName: 'Fieldset',
});

export const FieldsetStyleProvider = styleContext.Provider;
export const useFieldsetStyles = styleContext.useStyles;
