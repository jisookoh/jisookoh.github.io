'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { QrCode } from '@repo/ui/qr-code';
import { RadioGroup } from '@repo/ui/radio-group';
import { useState } from 'react';
type ErrorLevel = 'L' | 'M' | 'Q' | 'H';
export const ErrorCorrection = () => {
  const [errorLevel, setErrorLevel] = useState<ErrorLevel>('L');
  return (
    <div className="stack">
      <QrCode.Root
        defaultValue="http://ark-ui.com"
        encoding={{ ecc: errorLevel }}
      >
        <QrCode.Frame aria-label="생성된 QR 코드" role="img">
          <QrCode.Pattern />
        </QrCode.Frame>
      </QrCode.Root>
      <RadioGroup.Root
        defaultValue="L"
        orientation="horizontal"
        onValueChange={(e) => setErrorLevel(e.value as ErrorLevel)}
      >
        <div className="hstack">
          {['L', 'M', 'Q', 'H'].map((level) => (
            <RadioGroup.Item key={level} value={level}>
              <RadioGroup.ItemControl />
              <RadioGroup.ItemText>{level}</RadioGroup.ItemText>
              <RadioGroup.ItemHiddenInput />
            </RadioGroup.Item>
          ))}
        </div>
      </RadioGroup.Root>
    </div>
  );
};
