'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { PinInput, usePinInput } from '@repo/ui/pin-input';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const RootProvider = () => {
  const pinInput = usePinInput({
    onValueComplete: (e) => showInteractionResult('Pin Input', `입력 완료: ${e.valueAsString}`),
  });
  return (
    <div className="stack">
      <button onClick={() => pinInput.focus()}>초점 이동</button>

      <PinInput.RootProvider value={pinInput}>
        <PinInput.Label>인증번호</PinInput.Label>
        <PinInput.Control>
          {[0, 1, 2].map((id, index) => (
            <PinInput.Input key={id} index={index} />
          ))}
        </PinInput.Control>
        <PinInput.HiddenInput />
      </PinInput.RootProvider>
    </div>
  );
};
