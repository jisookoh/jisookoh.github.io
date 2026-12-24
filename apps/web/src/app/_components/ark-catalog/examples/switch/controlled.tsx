'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Switch } from '@repo/ui/switch';
import { useState } from 'react';
export const Controlled = () => {
  const [checked, setChecked] = useState(false);
  return (
    <Switch.Root
      checked={checked}
      onCheckedChange={(e) => setChecked(e.checked)}
    >
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>알림 받기</Switch.Label>
      <Switch.HiddenInput />
    </Switch.Root>
  );
};
