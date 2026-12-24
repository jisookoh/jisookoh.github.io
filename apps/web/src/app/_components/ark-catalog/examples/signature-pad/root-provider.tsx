'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { SignaturePad, useSignaturePad } from '@repo/ui/signature-pad';
import { RotateCcwIcon } from '@repo/ui/icons';
export const RootProvider = () => {
  const signaturePad = useSignaturePad();
  return (
    <div className="stack">
      <output>획 수: {signaturePad.paths.length}</output>
      <SignaturePad.RootProvider value={signaturePad}>
        <SignaturePad.Label>아래에 서명하세요</SignaturePad.Label>
        <SignaturePad.Control>
          <SignaturePad.Segment />
          <SignaturePad.ClearTrigger>
            <RotateCcwIcon />
          </SignaturePad.ClearTrigger>
          <SignaturePad.Guide />
        </SignaturePad.Control>
      </SignaturePad.RootProvider>
    </div>
  );
};
