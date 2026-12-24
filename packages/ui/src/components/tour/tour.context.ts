'use client';

import { createComponentStyleContext } from '../../internal';
import { tourRecipe } from './tour.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof tourRecipe>>({
  componentName: 'Tour',
  errorMessage: 'Tour compound components must be used within Tour.Root.',
});

export const TourStyleProvider = styleContext.Provider;
export const useTourStyles = styleContext.useStyles;
