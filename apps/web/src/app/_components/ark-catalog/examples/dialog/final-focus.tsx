'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import { useRef } from 'react';
import button from '../../styles/button';
export const FinalFocus = () => {
  const finalRef = useRef<HTMLButtonElement>(null);
  return (
    <div className="stack">
      <button className={button.Root} ref={finalRef}>
        대화상자를 닫으면 이곳으로 초점 이동
      </button>
      <Dialog.Root finalFocusEl={() => finalRef.current}>
        <Dialog.Trigger>대화상자 열기</Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.CloseTrigger aria-label="닫기">
                <XIcon />
              </Dialog.CloseTrigger>
              <Dialog.Title>초점 이동</Dialog.Title>
              <Dialog.Description>
                대화상자를 닫으면 위 버튼으로 초점이 이동합니다.
              </Dialog.Description>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </div>
  );
};
