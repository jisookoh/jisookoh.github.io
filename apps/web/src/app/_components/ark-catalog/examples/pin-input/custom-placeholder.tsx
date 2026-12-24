'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { PinInput } from '@repo/ui/pin-input';
export const CustomPlaceholder = () => (
  <PinInput.Root placeholder="*">
    <PinInput.Label>인증번호</PinInput.Label>
    <PinInput.Control>
      {[0, 1, 2].map((id, index) => (
        <PinInput.Input key={id} index={index} />
      ))}
    </PinInput.Control>
    <PinInput.HiddenInput />
  </PinInput.Root>
);
