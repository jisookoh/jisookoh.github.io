'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { SignaturePad } from '@repo/ui/signature-pad';
import { RotateCcwIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
export const Controlled = () => {
  const [paths, setPaths] = useState<string[]>([]);
  return (
    <div className="stack">
      <output>경로: {paths.length}</output>
      <SignaturePad.Root
        paths={paths}
        onDraw={(details) => setPaths(details.paths)}
      >
        <SignaturePad.Label>아래에 서명하세요</SignaturePad.Label>
        <SignaturePad.Control>
          <SignaturePad.Segment />
          <SignaturePad.ClearTrigger>
            <RotateCcwIcon />
          </SignaturePad.ClearTrigger>
          <SignaturePad.Guide />
        </SignaturePad.Control>
      </SignaturePad.Root>
      <button className={button.Root} onClick={() => setPaths([])}>
        지우기
      </button>
    </div>
  );
};
