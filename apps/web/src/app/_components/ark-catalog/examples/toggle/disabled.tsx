'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Toggle } from '@repo/ui/toggle';
import { BoldIcon } from '@repo/ui/icons';
export const Disabled = () => {
  return (
    <Toggle.Root aria-label="굵게" disabled>
      <BoldIcon />
    </Toggle.Root>
  );
};
