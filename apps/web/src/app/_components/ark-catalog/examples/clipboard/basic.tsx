'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Clipboard } from '@repo/ui/clipboard';
import { CheckIcon, ClipboardCopyIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  label = '링크 복사',
}: ExampleOptions = {}) {
  return (
    <Clipboard.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      value="https://ark-ui.com"
    >
      <Clipboard.Label>{label}</Clipboard.Label>
      <Clipboard.Control>
        <Clipboard.Input />
        <Clipboard.Trigger aria-label="클립보드에 복사">
          <Clipboard.Indicator copied={<CheckIcon />}>
            <ClipboardCopyIcon />
          </Clipboard.Indicator>
        </Clipboard.Trigger>
      </Clipboard.Control>
    </Clipboard.Root>
  );
}
