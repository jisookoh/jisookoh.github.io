'use client';

import { createComponentStyleContext } from '../../internal';
import { qrCodeRecipe } from './qr-code.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof qrCodeRecipe>>({
  componentName: 'QrCode',
});

export const QrCodeStyleProvider = styleContext.Provider;
export const useQrCodeStyles = styleContext.useStyles;
