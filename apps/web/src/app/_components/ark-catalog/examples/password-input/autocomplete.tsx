'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { PasswordInput } from '@repo/ui/password-input';
import { EyeIcon, EyeOffIcon } from '@repo/ui/icons';
export const Autocomplete = () => (
  <PasswordInput.Root autoComplete="new-password">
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
);
