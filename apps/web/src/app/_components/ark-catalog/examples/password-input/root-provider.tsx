'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { PasswordInput, usePasswordInput } from '@repo/ui/password-input';
import { EyeIcon, EyeOffIcon } from '@repo/ui/icons';
export const RootProvider = () => {
  const passwordInput = usePasswordInput();
  return (
    <div className="stack">
      <output>비밀번호 입력 상태 {passwordInput.visible ? 'visible' : 'hidden'}</output>
      <PasswordInput.RootProvider value={passwordInput}>
        <PasswordInput.Label>비밀번호</PasswordInput.Label>
        <PasswordInput.Control>
          <PasswordInput.Input />
          <PasswordInput.VisibilityTrigger>
            <PasswordInput.Indicator fallback={<EyeOffIcon />}>
              <EyeIcon />
            </PasswordInput.Indicator>
          </PasswordInput.VisibilityTrigger>
        </PasswordInput.Control>
      </PasswordInput.RootProvider>
    </div>
  );
};
