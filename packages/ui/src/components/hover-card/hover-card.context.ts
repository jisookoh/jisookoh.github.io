'use client';

import { createComponentStyleContext } from '../../internal';
import { hoverCardRecipe } from './hover-card.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof hoverCardRecipe>>({
  componentName: 'HoverCard',
});

export const HoverCardStyleProvider = styleContext.Provider;
export const useHoverCardStyles = styleContext.useStyles;
