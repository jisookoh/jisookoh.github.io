'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import type { ExampleOptions } from '../../options';

export function Input({
  size = 'md',
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  label = '이메일',
}: ExampleOptions = {}) {
  return (
    <Field.Root
      size={size}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
    >
      <Field.Label>
        {label}
        <Field.RequiredIndicator />
      </Field.Label>
      <Field.Input placeholder="name@example.com" />
      <Field.HelperText>안내 문구를 입력하세요.</Field.HelperText>
      <Field.ErrorText>입력값을 확인해 주세요.</Field.ErrorText>
    </Field.Root>
  );
}
