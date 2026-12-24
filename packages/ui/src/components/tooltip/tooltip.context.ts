'use client';

import { createComponentStyleContext } from '../../internal';
import { tooltipRecipe } from './tooltip.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof tooltipRecipe>>({
  componentName: 'Tooltip',
});

export const TooltipStyleProvider = styleContext.Provider;
export const useTooltipStyles = styleContext.useStyles;
