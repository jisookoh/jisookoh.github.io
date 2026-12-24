'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { QrCode, useQrCode } from '@repo/ui/qr-code';
export const RootProvider = () => {
  const qrCode = useQrCode({ value: 'http://ark-ui.com' });
  return (
    <div className="stack">
      <QrCode.RootProvider value={qrCode}>
        <QrCode.Frame aria-label="생성된 QR 코드" role="img">
          <QrCode.Pattern />
        </QrCode.Frame>
      </QrCode.RootProvider>
      <output>{qrCode.value}</output>
    </div>
  );
};
