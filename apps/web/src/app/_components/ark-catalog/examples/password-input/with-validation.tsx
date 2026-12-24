'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { PasswordInput } from '@repo/ui/password-input';
import { EyeIcon, EyeOffIcon } from '@repo/ui/icons';
import { useId, useMemo, useState } from 'react';
import styles from '../../styles/password-input';
export const WithValidation = () => {
  const [password, setPassword] = useState('');
  const messageId = useId();
  const isValid = useMemo(() => password.length >= 8, [password]);
  return (
    <PasswordInput.Root invalid={!isValid && password.length > 0}>
      <PasswordInput.Label>비밀번호 (최소 8자)</PasswordInput.Label>
      <PasswordInput.Control>
        <PasswordInput.Input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호 입력"
          aria-describedby={password.length > 0 ? messageId : undefined}
        />
        <PasswordInput.VisibilityTrigger>
          <PasswordInput.Indicator fallback={<EyeOffIcon />}>
            <EyeIcon />
          </PasswordInput.Indicator>
        </PasswordInput.VisibilityTrigger>
      </PasswordInput.Control>
      {password.length > 0 && !isValid && (
        <p id={messageId} role="status" className={styles.ValidationMessage} data-valid="false">
          비밀번호는 8자 이상이어야 합니다.
        </p>
      )}
      {isValid && password.length > 0 && (
        <p id={messageId} role="status" className={styles.ValidationMessage} data-valid="true">
          사용 가능한 비밀번호입니다.
        </p>
      )}
    </PasswordInput.Root>
  );
};
