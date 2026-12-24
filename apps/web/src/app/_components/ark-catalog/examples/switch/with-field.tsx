'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import { Switch } from '@repo/ui/switch';
export const WithField = () => (
  <Field.Root>
    <Switch.Root>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>알림 받기</Switch.Label>
      <Switch.HiddenInput />
    </Switch.Root>
    <Field.HelperText>추가 안내</Field.HelperText>
    <Field.ErrorText>입력값을 확인해 주세요.</Field.ErrorText>
  </Field.Root>
);
