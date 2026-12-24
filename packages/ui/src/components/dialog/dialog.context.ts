'use client';

import { createComponentStyleContext } from '../../internal';
import { dialogRecipe } from './dialog.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof dialogRecipe>>({
  componentName: 'Dialog',
});

export const DialogStyleProvider = styleContext.Provider;
export const useDialogStyles = styleContext.useStyles;
