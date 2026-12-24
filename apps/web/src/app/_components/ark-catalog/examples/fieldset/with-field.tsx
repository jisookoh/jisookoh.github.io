'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import { Fieldset } from '@repo/ui/fieldset';
export const WithField = () => {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>개인 정보</Fieldset.Legend>

      <Field.Root>
        <Field.Label>이름</Field.Label>
        <Field.Input placeholder="이름 입력" />
        <Field.HelperText>
          신분증에 적힌 대로 입력하세요.
        </Field.HelperText>
      </Field.Root>

      <Field.Root>
        <Field.Label>성</Field.Label>
        <Field.Input placeholder="성 입력" />
      </Field.Root>
    </Fieldset.Root>
  );
};
