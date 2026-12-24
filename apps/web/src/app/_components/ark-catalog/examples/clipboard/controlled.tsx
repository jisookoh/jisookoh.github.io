'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Clipboard } from '@repo/ui/clipboard';
import { CheckIcon, ClipboardCopyIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
export const Controlled = () => {
  const [url, setUrl] = useState('https://ark-ui.com');
  return (
    <div className="stack">
      <Clipboard.Root
        value={url}
        onValueChange={(details) => setUrl(details.value)}
      >
        <Clipboard.Label>링크 복사</Clipboard.Label>
        <Clipboard.Control>
          <Clipboard.Input />
          <Clipboard.Trigger>
            <Clipboard.Indicator copied={<CheckIcon />}>
              <ClipboardCopyIcon />
            </Clipboard.Indicator>
          </Clipboard.Trigger>
        </Clipboard.Control>
      </Clipboard.Root>

      <button className={button.Root} onClick={() => setUrl('https://chakra-ui.com')}>
        주소 변경
      </button>
    </div>
  );
};
