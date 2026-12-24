'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import { Fieldset } from '@repo/ui/fieldset';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  disabled = false,
  invalid = false,
  label = '기본 정보',
}: ExampleOptions = {}) {
  return (
    <Fieldset.Root size={size} disabled={disabled} invalid={invalid}>
      <Fieldset.Legend>{label}</Fieldset.Legend>

      <Field.Root size={size}>
        <Field.Label>이름</Field.Label>
        <Field.Input placeholder="홍길동" />
      </Field.Root>

      <Field.Root size={size}>
        <Field.Label>이메일</Field.Label>
        <Field.Input type="email" placeholder="john@example.com" />
      </Field.Root>
      <Fieldset.ErrorText>필수 정보를 모두 입력해 주세요.</Fieldset.ErrorText>
    </Fieldset.Root>
  );
}
