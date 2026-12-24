'use client';

import { createComponentStyleContext } from '../../internal';
import { comboboxRecipe } from './combobox.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof comboboxRecipe>>({
  componentName: 'Combobox',
});

export const ComboboxStyleProvider = styleContext.Provider;
export const useComboboxStyles = styleContext.useStyles;
