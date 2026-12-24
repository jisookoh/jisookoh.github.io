'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Toggle } from '@repo/ui/toggle';
import { HeartIcon } from '@repo/ui/icons';
export const Indicator = () => {
  return (
    <Toggle.Root aria-label="즐겨찾기">
      <Toggle.Indicator fallback={<HeartIcon />}>
        <HeartIcon fill="currentColor" />
      </Toggle.Indicator>
    </Toggle.Root>
  );
};
