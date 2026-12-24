'use client';

import { createComponentStyleContext } from '../../internal';
import { toggleRecipe } from './toggle.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof toggleRecipe>>({
  componentName: 'Toggle',
  errorMessage: 'Toggle compound components must be used within Toggle.Root.',
});

export const ToggleStyleProvider = styleContext.Provider;
export const useToggleStyles = styleContext.useStyles;
