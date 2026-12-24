'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Checkbox } from '@repo/ui/checkbox';
import { Fieldset } from '@repo/ui/fieldset';
import { CheckIcon } from '@repo/ui/icons';
export const GroupWithFieldset = () => (
  <Fieldset.Root>
    <Fieldset.Legend>프레임워크 선택</Fieldset.Legend>
    <Fieldset.HelperText>
      선호하는 프레임워크를 고르세요.
    </Fieldset.HelperText>
    <Checkbox.Group defaultValue={['react']} name="framework">
      {items.map((item) => (
        <Checkbox.Root value={item.value} key={item.value}>
          <Checkbox.Control>
            <Checkbox.Indicator>
              <CheckIcon />
            </Checkbox.Indicator>
          </Checkbox.Control>
          <Checkbox.Label>{item.label}</Checkbox.Label>
          <Checkbox.HiddenInput />
        </Checkbox.Root>
      ))}
    </Checkbox.Group>
  </Fieldset.Root>
);
const items = [
  { label: 'React', value: 'react' },
  { label: 'Solid', value: 'solid' },
  { label: 'Vue', value: 'vue' },
];
