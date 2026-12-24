'use client';

import { createComponentStyleContext } from '../../internal';
import { calloutRecipe } from './callout.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof calloutRecipe>>({
  componentName: 'Callout',
  errorMessage: 'Callout compound components must be used within Callout.Root.',
});

export const CalloutStyleProvider = styleContext.Provider;
export const useCalloutStyles = styleContext.useStyles;
