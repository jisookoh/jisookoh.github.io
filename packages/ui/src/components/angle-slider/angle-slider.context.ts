'use client';

import { createComponentStyleContext } from '../../internal';
import { angleSliderRecipe } from './angle-slider.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof angleSliderRecipe>>({
  componentName: 'AngleSlider',
});

export const AngleSliderStyleProvider = styleContext.Provider;
export const useAngleSliderStyles = styleContext.useStyles;
