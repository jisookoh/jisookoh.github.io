'use client';

import { createComponentStyleContext } from '../../internal';
import { toastRecipe } from './toast.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof toastRecipe>>({
  componentName: 'Toast',
  errorMessage: 'Toast compound components must be rendered inside Toast.Toaster.',
});

export const ToastStyleProvider = styleContext.Provider;
export const useToastStyles = styleContext.useStyles;
