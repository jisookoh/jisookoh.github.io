'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
export const CustomControl = () => (
  <Field.Root invalid>
    <Field.Label>맞춤 입력</Field.Label>
    <Field.Context>{(context) => <input {...context.getInputProps()} />}</Field.Context>
    <Field.HelperText>
      입력 속성을 직접 설정할 수 있습니다.
    </Field.HelperText>
    <Field.ErrorText>입력에 오류가 있습니다.</Field.ErrorText>
  </Field.Root>
);
