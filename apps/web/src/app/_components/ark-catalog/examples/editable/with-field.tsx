'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Editable } from '@repo/ui/editable';
import { Field } from '@repo/ui/field';
export const WithField = () => (
  <Field.Root>
    <Editable.Root placeholder="자기소개 입력">
      <Editable.Label>자기소개</Editable.Label>
      <Editable.Area>
        <Editable.Input />
        <Editable.Preview />
      </Editable.Area>
    </Editable.Root>
    <Field.HelperText>눌러서 자기소개 수정</Field.HelperText>
    <Field.ErrorText>자기소개를 입력하세요.</Field.ErrorText>
  </Field.Root>
);
