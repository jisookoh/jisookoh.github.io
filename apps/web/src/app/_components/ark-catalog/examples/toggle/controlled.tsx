'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Toggle } from '@repo/ui/toggle';
import { HeartIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const Controlled = () => {
  const [pressed, setPressed] = useState(false);
  return (
    <Toggle.Root
      aria-label="즐겨찾기"
      pressed={pressed}
      onPressedChange={setPressed}
    >
      <Toggle.Indicator fallback={<HeartIcon />}>
        <HeartIcon fill="currentColor" />
      </Toggle.Indicator>
    </Toggle.Root>
  );
};
