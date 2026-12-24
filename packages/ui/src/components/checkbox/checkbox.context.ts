'use client';

import { createComponentStyleContext } from '../../internal';
import { checkboxRecipe } from './checkbox.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof checkboxRecipe>>({
  componentName: 'Checkbox',
  errorMessage:
    'Checkbox compound components must be used within Checkbox.Root, Checkbox.RootProvider, Checkbox.Group, or Checkbox.GroupProvider.',
});

export const CheckboxStyleProvider = styleContext.Provider;
export const useCheckboxStyles = styleContext.useStyles;
