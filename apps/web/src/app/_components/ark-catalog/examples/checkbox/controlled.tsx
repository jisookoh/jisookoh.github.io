'use client';
import type { CheckboxCheckedState } from '@repo/ui/checkbox';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Checkbox } from '@repo/ui/checkbox';
import { CheckIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const Controlled = () => {
  const [checked, setChecked] = useState<CheckboxCheckedState>(true);
  return (
    <Checkbox.Root
      checked={checked}
      onCheckedChange={(e) => setChecked(e.checked)}
    >
      <Checkbox.Control>
        <Checkbox.Indicator>
          <CheckIcon />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>체크박스</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  );
};
