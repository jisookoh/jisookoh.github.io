'use client';

import { createComponentStyleContext } from '../../internal';
import { toggleGroupRecipe } from './toggle-group.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof toggleGroupRecipe>>({
  componentName: 'ToggleGroup',
});

export const ToggleGroupStyleProvider = styleContext.Provider;
export const useToggleGroupStyles = styleContext.useStyles;
