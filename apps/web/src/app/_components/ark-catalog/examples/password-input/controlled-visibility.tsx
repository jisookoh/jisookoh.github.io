'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { PasswordInput } from '@repo/ui/password-input';
import { EyeIcon, EyeOffIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const ControlledVisibility = () => {
  const [visible, setVisible] = useState(false);
  return (
    <PasswordInput.Root
      visible={visible}
      onVisibilityChange={(e) => setVisible(e.visible)}
    >
      <PasswordInput.Label>
        비밀번호 상태 {visible ? 'visible' : 'hidden'}
      </PasswordInput.Label>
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
};
