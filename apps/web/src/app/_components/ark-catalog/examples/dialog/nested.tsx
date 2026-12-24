'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog, useDialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import button from '../../styles/button';
import styles from '../../styles/dialog';
export const Nested = () => {
  const parentDialog = useDialog();
  const childDialog = useDialog();
  return (
    <>
      <button className={button.Root} onClick={() => parentDialog.setOpen(true)}>
        상위 대화상자 열기
      </button>

      <Dialog.RootProvider value={parentDialog}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.CloseTrigger aria-label="닫기">
                <XIcon />
              </Dialog.CloseTrigger>
              <Dialog.Title>상위 대화상자</Dialog.Title>
              <Dialog.Description>
                하위 창을 열면 창이 겹치는 순서를 확인할 수 있습니다.
              </Dialog.Description>
              <div className={styles.Body}>
                <button className={button.Root} onClick={() => childDialog.setOpen(true)}>
                  하위 대화상자 열기
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.RootProvider>

      <Dialog.RootProvider value={childDialog}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.CloseTrigger aria-label="닫기">
                <XIcon />
              </Dialog.CloseTrigger>
              <Dialog.Title>하위 대화상자</Dialog.Title>
              <Dialog.Description>
                상위 대화상자 위에 표시됩니다.
              </Dialog.Description>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.RootProvider>
    </>
  );
};
