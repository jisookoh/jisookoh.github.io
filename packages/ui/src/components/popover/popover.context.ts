'use client';

import { createComponentStyleContext } from '../../internal';
import { popoverRecipe } from './popover.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof popoverRecipe>>({
  componentName: 'Popover',
});

export const PopoverStyleProvider = styleContext.Provider;
export const usePopoverStyles = styleContext.useStyles;
