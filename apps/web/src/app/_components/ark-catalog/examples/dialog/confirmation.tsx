'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog, useDialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
import field from '../../styles/field';
import styles from '../../styles/dialog';
export const Confirmation = () => {
  const [formContent, setFormContent] = useState('');
  const [isParentDialogOpen, setIsParentDialogOpen] = useState(false);
  const parentDialog = useDialog({
    open: isParentDialogOpen,
    onOpenChange: (details) => {
      if (!details.open && formContent.trim()) {
        confirmDialog.setOpen(true);
      } else {
        setIsParentDialogOpen(details.open);
      }
    },
  });
  const confirmDialog = useDialog();
  const handleConfirmClose = () => {
    confirmDialog.setOpen(false);
    setIsParentDialogOpen(false);
    setFormContent('');
  };
  return (
    <>
      <button className={button.Root} onClick={() => parentDialog.setOpen(true)}>
        양식 열기
      </button>

      <Dialog.RootProvider value={parentDialog}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.CloseTrigger aria-label="닫기">
                <XIcon />
              </Dialog.CloseTrigger>
              <Dialog.Title>내용 편집</Dialog.Title>
              <Dialog.Description>
                내용을 수정하세요. 저장하지 않고 닫으면 확인을 요청합니다.
              </Dialog.Description>
              <div className={styles.Body}>
                <textarea
                  aria-label="편집할 내용"
                  className={field.Textarea}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="텍스트 입력…"
                  rows={4}
                />
              </div>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.RootProvider>

      <Dialog.RootProvider value={confirmDialog}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.CloseTrigger aria-label="닫기">
                <XIcon />
              </Dialog.CloseTrigger>
              <Dialog.Title>저장하지 않은 변경 사항</Dialog.Title>
              <Dialog.Description>
                저장하지 않고 닫을까요?
              </Dialog.Description>
              <div className={styles.Actions}>
                <button className={button.Root} onClick={() => confirmDialog.setOpen(false)}>
                  계속 편집
                </button>
                <button className={button.Root} data-variant="solid" onClick={handleConfirmClose}>
                  변경 사항 버리기
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.RootProvider>
    </>
  );
};
