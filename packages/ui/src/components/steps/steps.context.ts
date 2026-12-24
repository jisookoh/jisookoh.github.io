'use client';

import { createComponentStyleContext } from '../../internal';
import { stepsRecipe } from './steps.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof stepsRecipe>>({
  componentName: 'Steps',
});

export const StepsStyleProvider = styleContext.Provider;
export const useStepsStyles = styleContext.useStyles;
