'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { QrCode } from '@repo/ui/qr-code';
import Image from 'next/image';
export const Overlay = () => {
  return (
    <QrCode.Root defaultValue="http://ark-ui.com" encoding={{ ecc: 'H' }}>
      <QrCode.Frame aria-label="생성된 QR 코드" role="img">
        <QrCode.Pattern />
      </QrCode.Frame>
      <QrCode.Overlay>
        <Image
          src="https://ark-ui.com/icon-192.png"
          alt="Ark UI 로고"
          width={24}
          height={24}
          unoptimized
        />
      </QrCode.Overlay>
    </QrCode.Root>
  );
};
