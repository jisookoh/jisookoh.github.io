'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { QrCode } from '@repo/ui/qr-code';
export const Download = () => {
  return (
    <QrCode.Root defaultValue="http://ark-ui.com">
      <QrCode.Frame aria-label="생성된 QR 코드" role="img">
        <QrCode.Pattern />
      </QrCode.Frame>
      <QrCode.DownloadTrigger fileName="qr-code.png" mimeType="image/png">
        다운로드
      </QrCode.DownloadTrigger>
    </QrCode.Root>
  );
};
