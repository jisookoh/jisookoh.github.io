'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { PasswordInput } from '@repo/ui/password-input';
import { passwordStrength, type Options } from 'check-password-strength';
import { EyeIcon, EyeOffIcon } from '@repo/ui/icons';
import { useMemo, useState } from 'react';
import styles from '../../styles/password-input';
const strengthOptions: Options<string> = [
  { id: 0, value: 'weak', minDiversity: 0, minLength: 0 },
  { id: 1, value: 'medium', minDiversity: 2, minLength: 6 },
  { id: 2, value: 'strong', minDiversity: 4, minLength: 8 },
];
export const StrengthMeter = () => {
  const [password, setPassword] = useState('asdfasdf');
  const strength = useMemo(() => {
    if (!password) return null;
    const { value } = passwordStrength(password, strengthOptions);
    return value;
  }, [password]);
  return (
    <PasswordInput.Root>
      <PasswordInput.Label>비밀번호</PasswordInput.Label>
      <PasswordInput.Control>
        <PasswordInput.Input
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
          placeholder="비밀번호 입력"
        />
        <PasswordInput.VisibilityTrigger>
          <PasswordInput.Indicator fallback={<EyeOffIcon />}>
            <EyeIcon />
          </PasswordInput.Indicator>
        </PasswordInput.VisibilityTrigger>
      </PasswordInput.Control>
      {strength && (
        <div className={styles.StrengthMeter}>
          <div
            className={styles.StrengthBar}
            role="meter"
            aria-label="비밀번호 강도"
            aria-valuemin={0}
            aria-valuemax={2}
            aria-valuenow={strengthOptions.findIndex((option) => option.value === strength)}
            aria-valuetext={`${strength} password`}
          >
            <div className={styles.StrengthFill} data-strength={strength} />
          </div>
          <div className={styles.StrengthLabel}>{strength} 비밀번호</div>
        </div>
      )}
    </PasswordInput.Root>
  );
};
