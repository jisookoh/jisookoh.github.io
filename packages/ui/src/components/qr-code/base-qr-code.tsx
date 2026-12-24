'use client';

import { QrCode as ArkQrCode, useQrCode, useQrCodeContext } from '@ark-ui/react/qr-code';

export const BaseQrCodeRoot = ArkQrCode.Root;
export const BaseQrCodeRootProvider = ArkQrCode.RootProvider;
export const BaseQrCodeFrame = ArkQrCode.Frame;
export const BaseQrCodePattern = ArkQrCode.Pattern;
export const BaseQrCodeOverlay = ArkQrCode.Overlay;
export const BaseQrCodeDownloadTrigger = ArkQrCode.DownloadTrigger;
export const BaseQrCodeContext = ArkQrCode.Context;

export { useQrCode, useQrCodeContext };
