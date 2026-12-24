'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import { SignaturePad } from '@repo/ui/signature-pad';
import { RotateCcwIcon } from '@repo/ui/icons';
export const WithField = () => (
  <Field.Root>
    <SignaturePad.Root>
      <SignaturePad.Label>레이블</SignaturePad.Label>
      <SignaturePad.Control>
        <SignaturePad.Segment />
        <SignaturePad.ClearTrigger>
          <RotateCcwIcon />
        </SignaturePad.ClearTrigger>
        <SignaturePad.Guide />
      </SignaturePad.Control>
    </SignaturePad.Root>
    <Field.HelperText>추가 안내</Field.HelperText>
    <Field.ErrorText>입력값을 확인해 주세요.</Field.ErrorText>
  </Field.Root>
);
