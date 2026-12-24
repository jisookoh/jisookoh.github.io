'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { QrCode } from '@repo/ui/qr-code';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
}: ExampleOptions = {}) {
  return (
    <QrCode.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      defaultValue="http://ark-ui.com"
    >
      <QrCode.Frame aria-label="생성된 QR 코드" role="img">
        <QrCode.Pattern />
      </QrCode.Frame>
    </QrCode.Root>
  );
}
