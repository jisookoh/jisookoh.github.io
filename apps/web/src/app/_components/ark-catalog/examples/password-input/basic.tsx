'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { PasswordInput } from '@repo/ui/password-input';
import { EyeIcon, EyeOffIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  label = '비밀번호',
}: ExampleOptions = {}) {
  return (
    <PasswordInput.Root
      size={size}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
    >
      <PasswordInput.Label>{label}</PasswordInput.Label>
      <PasswordInput.Control>
        <PasswordInput.Input />
        <PasswordInput.VisibilityTrigger>
          <PasswordInput.Indicator fallback={<EyeOffIcon />}>
            <EyeIcon />
          </PasswordInput.Indicator>
        </PasswordInput.VisibilityTrigger>
      </PasswordInput.Control>
    </PasswordInput.Root>
  );
}
