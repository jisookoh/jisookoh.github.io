'use client';

import { createComponentStyleContext } from '../../internal';
import { passwordInputRecipe } from './password-input.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof passwordInputRecipe>>({
  componentName: 'PasswordInput',
});

export const PasswordInputStyleProvider = styleContext.Provider;
export const usePasswordInputStyles = styleContext.useStyles;
