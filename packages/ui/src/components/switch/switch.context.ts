'use client';

import { createComponentStyleContext } from '../../internal';
import { switchRecipe } from './switch.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof switchRecipe>>({
  componentName: 'Switch',
});

export const SwitchStyleProvider = styleContext.Provider;
export const useSwitchStyles = styleContext.useStyles;
