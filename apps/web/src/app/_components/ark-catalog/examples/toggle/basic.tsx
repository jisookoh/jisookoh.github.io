'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Toggle } from '@repo/ui/toggle';
import { BoldIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  disabled = false,
  defaultChecked = false,
  label = '굵게',
}: ExampleOptions = {}) {
  return (
    <Toggle.Root
      size={size}
      disabled={disabled}
      defaultPressed={defaultChecked}
      aria-label={label}
    >
      <BoldIcon />
    </Toggle.Root>
  );
}
