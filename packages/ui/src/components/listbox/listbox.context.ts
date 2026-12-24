'use client';

import { createComponentStyleContext } from '../../internal';
import { listboxRecipe } from './listbox.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof listboxRecipe>>({
  componentName: 'Listbox',
});

export const ListboxStyleProvider = styleContext.Provider;
export const useListboxStyles = styleContext.useStyles;
