'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Clipboard, useClipboard } from '@repo/ui/clipboard';
import { CheckIcon, ClipboardCopyIcon } from '@repo/ui/icons';
export const RootProvider = () => {
  const clipboard = useClipboard({ value: 'https://ark-ui.com' });
  return (
    <div className="stack">
      <output>
        값: {clipboard.value}, 복사 상태: {String(clipboard.copied)}
      </output>
      <Clipboard.RootProvider value={clipboard}>
        <Clipboard.Label>링크 복사</Clipboard.Label>
        <Clipboard.Control>
          <Clipboard.Input />
          <Clipboard.Trigger>
            <Clipboard.Indicator copied={<CheckIcon />}>
              <ClipboardCopyIcon />
            </Clipboard.Indicator>
          </Clipboard.Trigger>
        </Clipboard.Control>
      </Clipboard.RootProvider>
    </div>
  );
};
