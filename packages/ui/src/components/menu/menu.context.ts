'use client';

import { createComponentStyleContext } from '../../internal';
import { menuRecipe } from './menu.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof menuRecipe>>({
  componentName: 'Menu',
});

export const MenuStyleProvider = styleContext.Provider;
export const useMenuStyles = styleContext.useStyles;
