'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { PinInput } from '@repo/ui/pin-input';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  count = 4,
  mask = false,
  otp = true,
  blurOnComplete = false,
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  label = '인증번호',
}: ExampleOptions = {}) {
  return (
    <PinInput.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      count={count}
      mask={mask}
      otp={otp}
      blurOnComplete={blurOnComplete}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
    >
      <PinInput.Label required={required}>{label}</PinInput.Label>
      <PinInput.Control>
        {Array.from({ length: count }, (_, index) => (
          <PinInput.Input key={index} index={index} />
        ))}
      </PinInput.Control>
      <PinInput.HiddenInput />
    </PinInput.Root>
  );
}
