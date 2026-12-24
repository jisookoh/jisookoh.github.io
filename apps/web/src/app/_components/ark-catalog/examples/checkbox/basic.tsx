'use client';

import { Checkbox } from '@repo/ui/checkbox';
import { Check } from '@repo/ui/icons';

import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  defaultChecked = true,
  label = '이메일 알림',
}: ExampleOptions = {}) {
  return (
    <Checkbox.Root
      size={size}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
      defaultChecked={defaultChecked}
    >
      <Checkbox.Control>
        <Checkbox.Indicator>
          <Check aria-hidden />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>{label}</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  );
}
