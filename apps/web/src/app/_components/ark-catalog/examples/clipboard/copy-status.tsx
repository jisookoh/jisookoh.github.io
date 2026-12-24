'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Clipboard } from '@repo/ui/clipboard';
import { CheckIcon, ClipboardCopyIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const CopyStatus = () => {
  const [copyCount, setCopyCount] = useState(0);
  return (
    <Clipboard.Root
      value="https://ark-ui.com"
      onStatusChange={(details) => {
        if (details.copied) setCopyCount((prev) => prev + 1);
      }}
    >
      <Clipboard.Control>
        <Clipboard.Trigger>
          <Clipboard.Indicator copied={<CheckIcon />}>
            <ClipboardCopyIcon />
          </Clipboard.Indicator>
          <Clipboard.ValueText />
        </Clipboard.Trigger>
      </Clipboard.Control>
      <p>복사 완료 {copyCount} 회</p>
    </Clipboard.Root>
  );
};
