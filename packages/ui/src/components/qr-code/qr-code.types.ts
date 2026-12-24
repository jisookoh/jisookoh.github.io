import type * as ArkQrCode from '@ark-ui/react/qr-code';

import type { RecipeProps, StyledPrimitiveProps } from '../../internal';
import type { QrCodeVariants } from './qr-code.recipe';

export type QrCodeRootProps = RecipeProps<ArkQrCode.QrCodeRootProps, QrCodeVariants>;
export type QrCodeRootProviderProps = RecipeProps<
  ArkQrCode.QrCodeRootProviderProps,
  QrCodeVariants
>;
export type QrCodeFrameProps = StyledPrimitiveProps<ArkQrCode.QrCodeFrameProps>;
export type QrCodePatternProps = StyledPrimitiveProps<ArkQrCode.QrCodePatternProps>;
export type QrCodeOverlayProps = StyledPrimitiveProps<ArkQrCode.QrCodeOverlayProps>;
export type QrCodeDownloadTriggerProps = StyledPrimitiveProps<ArkQrCode.QrCodeDownloadTriggerProps>;
export type QrCodeContextProps = ArkQrCode.QrCodeContextProps;
