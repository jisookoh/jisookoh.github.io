'use client';

import { createComponentStyleContext } from '../../internal';
import { navigationMenuRecipe } from './navigation-menu.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof navigationMenuRecipe>>({
  componentName: 'NavigationMenu',
});

export const NavigationMenuStyleProvider = styleContext.Provider;
export const useNavigationMenuStyles = styleContext.useStyles;
