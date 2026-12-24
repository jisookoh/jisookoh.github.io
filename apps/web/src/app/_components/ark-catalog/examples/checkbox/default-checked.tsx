'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Checkbox } from '@repo/ui/checkbox';
import { CheckIcon } from '@repo/ui/icons';
export const DefaultChecked = () => (
  <Checkbox.Root defaultChecked>
    <Checkbox.Control>
      <Checkbox.Indicator>
        <CheckIcon />
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.Label>체크박스</Checkbox.Label>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
);
