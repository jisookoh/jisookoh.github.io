'use client';

import { createComponentStyleContext } from '../../internal';
import { clipboardRecipe } from './clipboard.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof clipboardRecipe>>({
  componentName: 'Clipboard',
});

export const ClipboardStyleProvider = styleContext.Provider;
export const useClipboardStyles = styleContext.useStyles;
