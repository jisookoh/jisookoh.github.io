'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import { useRef } from 'react';
import field from '../../styles/field';
import styles from '../../styles/dialog';
export const InitialFocus = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <Dialog.Root initialFocusEl={() => inputRef.current}>
      <Dialog.Trigger>대화상자 열기</Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.CloseTrigger aria-label="닫기">
              <XIcon />
            </Dialog.CloseTrigger>
            <Dialog.Title>프로필 수정</Dialog.Title>
            <Dialog.Description>
              대화상자를 열면 첫 입력란에 초점이 맞춰집니다.
            </Dialog.Description>
            <div className={styles.Body}>
              <input
                aria-label="이름 입력"
                ref={inputRef}
                className={field.Input}
                placeholder="이름 입력…"
              />
              <input aria-label="이메일 입력" className={field.Input} placeholder="이메일 입력…" />
            </div>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
