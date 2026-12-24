'use client';

import { createComponentStyleContext } from '../../internal';
import { tabsRecipe } from './tabs.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof tabsRecipe>>({
  componentName: 'Tabs',
});

export const TabsStyleProvider = styleContext.Provider;
export const useTabsStyles = styleContext.useStyles;
