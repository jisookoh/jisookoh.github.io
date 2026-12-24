'use client';

import { createComponentStyleContext } from '../../internal';
import { drawerRecipe } from './drawer.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof drawerRecipe>>({
  componentName: 'Drawer',
});

export const DrawerStyleProvider = styleContext.Provider;
export const useDrawerStyles = styleContext.useStyles;
