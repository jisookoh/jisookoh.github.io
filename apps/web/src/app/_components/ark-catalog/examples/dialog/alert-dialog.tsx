'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import button from '../../styles/button';
import styles from '../../styles/dialog';
export const AlertDialog = () => (
  <Dialog.Root role="alertdialog">
    <Dialog.Trigger>계정 삭제</Dialog.Trigger>
    <Portal>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>정말 삭제하시겠어요?</Dialog.Title>
          <Dialog.Description>
            계정과 모든 데이터가 영구 삭제됩니다. 이 작업은 되돌릴 수 없습니다.
          </Dialog.Description>
          <div className={styles.Actions}>
            <Dialog.CloseTrigger>취소</Dialog.CloseTrigger>
            <button className={button.Root} data-variant="solid">
              계정 삭제
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
