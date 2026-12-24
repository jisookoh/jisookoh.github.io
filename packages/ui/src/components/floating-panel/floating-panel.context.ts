'use client';

import { createComponentStyleContext } from '../../internal';
import { floatingPanelRecipe } from './floating-panel.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof floatingPanelRecipe>>({
  componentName: 'FloatingPanel',
});

export const FloatingPanelStyleProvider = styleContext.Provider;
export const useFloatingPanelStyles = styleContext.useStyles;
