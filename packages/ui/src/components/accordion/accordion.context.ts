'use client';

import { createComponentStyleContext } from '../../internal';
import { accordionRecipe } from './accordion.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof accordionRecipe>>({
  componentName: 'Accordion',
});

export const AccordionStyleProvider = styleContext.Provider;
export const useAccordionStyles = styleContext.useStyles;
