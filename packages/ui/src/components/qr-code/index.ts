'use client';

export {
  QrCode,
  QrCodeContext,
  QrCodeDownloadTrigger,
  QrCodeFrame,
  QrCodeOverlay,
  QrCodePattern,
  QrCodeRoot,
  QrCodeRootProvider,
} from './qr-code';
export { useQrCode, useQrCodeContext } from './base-qr-code';
export { qrCodeRecipe } from './qr-code.recipe';
export type { QrCodeVariants } from './qr-code.recipe';
export type {
  QrCodeContextProps,
  QrCodeDownloadTriggerProps,
  QrCodeFrameProps,
  QrCodeOverlayProps,
  QrCodePatternProps,
  QrCodeRootProps,
  QrCodeRootProviderProps,
} from './qr-code.types';
export type {
  QrCodeGenerateOptions,
  QrCodeGenerateResult,
  UseQrCodeContext,
  UseQrCodeProps,
  UseQrCodeReturn,
} from '@ark-ui/react/qr-code';
