'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Checkbox } from '@repo/ui/checkbox';
import { Fieldset } from '@repo/ui/fieldset';
import { CheckIcon } from '@repo/ui/icons';
export const WithCheckbox = () => {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>이메일 설정</Fieldset.Legend>

      <Checkbox.Root defaultChecked>
        <Checkbox.Control>
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Control>
        <Checkbox.Label>제품 소식</Checkbox.Label>
        <Checkbox.HiddenInput />
      </Checkbox.Root>

      <Checkbox.Root>
        <Checkbox.Control>
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Control>
        <Checkbox.Label>광고 이메일</Checkbox.Label>
        <Checkbox.HiddenInput />
      </Checkbox.Root>
    </Fieldset.Root>
  );
};
