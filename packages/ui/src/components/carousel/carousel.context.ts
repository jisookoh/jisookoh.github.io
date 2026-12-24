'use client';

import { createComponentStyleContext } from '../../internal';
import { carouselRecipe } from './carousel.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof carouselRecipe>>({
  componentName: 'Carousel',
});

export const CarouselStyleProvider = styleContext.Provider;
export const useCarouselStyles = styleContext.useStyles;
