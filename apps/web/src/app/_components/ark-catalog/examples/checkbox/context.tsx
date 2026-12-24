'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Checkbox } from '@repo/ui/checkbox';
import { CheckIcon } from '@repo/ui/icons';
export const Context = () => (
  <Checkbox.Root>
    <Checkbox.Control>
      <Checkbox.Indicator>
        <CheckIcon />
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.Context>
      {(checkbox) => (
        <Checkbox.Label>
          선택 상태: {checkbox.checked ? '선택' : '해제'}
        </Checkbox.Label>
      )}
    </Checkbox.Context>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
);
