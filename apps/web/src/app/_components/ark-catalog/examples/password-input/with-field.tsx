'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import { PasswordInput } from '@repo/ui/password-input';
import { EyeIcon, EyeOffIcon } from '@repo/ui/icons';
export const WithField = () => (
  <Field.Root>
    <PasswordInput.Root>
      <PasswordInput.Label>비밀번호</PasswordInput.Label>
      <PasswordInput.Control>
        <PasswordInput.Input />
        <PasswordInput.VisibilityTrigger>
          <PasswordInput.Indicator fallback={<EyeOffIcon />}>
            <EyeIcon />
          </PasswordInput.Indicator>
        </PasswordInput.VisibilityTrigger>
      </PasswordInput.Control>
    </PasswordInput.Root>
    <Field.HelperText>비밀번호 입력</Field.HelperText>
    <Field.ErrorText>비밀번호를 입력하세요.</Field.ErrorText>
  </Field.Root>
);
