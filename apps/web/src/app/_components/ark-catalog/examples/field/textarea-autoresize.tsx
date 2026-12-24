'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
export const TextareaAutoresize = () => (
  <Field.Root>
    <Field.Label>레이블</Field.Label>
    <Field.Textarea autoresize />
    <Field.HelperText>추가 안내</Field.HelperText>
    <Field.ErrorText>입력값을 확인해 주세요.</Field.ErrorText>
  </Field.Root>
);
