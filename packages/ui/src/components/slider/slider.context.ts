'use client';

import { createComponentStyleContext } from '../../internal';
import { sliderRecipe } from './slider.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof sliderRecipe>>({
  componentName: 'Slider',
});

export const SliderStyleProvider = styleContext.Provider;
export const useSliderStyles = styleContext.useStyles;
