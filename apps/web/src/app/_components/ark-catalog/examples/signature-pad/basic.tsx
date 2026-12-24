'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { SignaturePad } from '@repo/ui/signature-pad';
import { RotateCcwIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  disabled = false,
  readOnly = false,
  label = '서명',
}: ExampleOptions = {}) {
  return (
    <SignaturePad.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      disabled={disabled}
      readOnly={readOnly}
    >
      <SignaturePad.Label>{label}</SignaturePad.Label>
      <SignaturePad.Control>
        <SignaturePad.Segment />
        <SignaturePad.ClearTrigger aria-label="서명 지우기">
          <RotateCcwIcon />
        </SignaturePad.ClearTrigger>
        <SignaturePad.Guide />
      </SignaturePad.Control>
    </SignaturePad.Root>
  );
}
