'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
export const Select = () => (
  <Field.Root>
    <Field.Label>레이블</Field.Label>
    <Field.Select>
      <option value="1">항목 1</option>
      <option value="2">항목 2</option>
      <option value="3">항목 3</option>
    </Field.Select>
    <Field.HelperText>추가 안내</Field.HelperText>
    <Field.ErrorText>입력값을 확인해 주세요.</Field.ErrorText>
  </Field.Root>
);
