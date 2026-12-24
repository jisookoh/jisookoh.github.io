'use client';

import { createComponentStyleContext } from '../../internal';
import { signaturePadRecipe } from './signature-pad.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof signaturePadRecipe>>({
  componentName: 'SignaturePad',
});

export const SignaturePadStyleProvider = styleContext.Provider;
export const useSignaturePadStyles = styleContext.useStyles;
