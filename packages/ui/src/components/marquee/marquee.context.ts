'use client';

import { createComponentStyleContext } from '../../internal';
import { marqueeRecipe } from './marquee.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof marqueeRecipe>>({
  componentName: 'Marquee',
});

export const MarqueeStyleProvider = styleContext.Provider;
export const useMarqueeStyles = styleContext.useStyles;
