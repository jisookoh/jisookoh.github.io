'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import { Fieldset, useFieldset } from '@repo/ui/fieldset';
export const RootProvider = () => {
  const fieldset = useFieldset();
  return (
    <Fieldset.RootProvider value={fieldset}>
      <Fieldset.Legend>연락처 정보</Fieldset.Legend>

      <Field.Root>
        <Field.Label>이름</Field.Label>
        <Field.Input placeholder="홍길동" />
      </Field.Root>

      <Field.Root>
        <Field.Label>이메일</Field.Label>
        <Field.Input type="email" placeholder="john@example.com" />
      </Field.Root>
    </Fieldset.RootProvider>
  );
};
