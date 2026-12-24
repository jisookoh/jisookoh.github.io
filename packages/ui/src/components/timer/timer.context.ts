'use client';

import { createComponentStyleContext } from '../../internal';
import { timerRecipe } from './timer.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof timerRecipe>>({
  componentName: 'Timer',
});

export const TimerStyleProvider = styleContext.Provider;
export const useTimerStyles = styleContext.useStyles;
