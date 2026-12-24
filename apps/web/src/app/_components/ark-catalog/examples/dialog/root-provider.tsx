'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog, useDialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import button from '../../styles/button';
export const RootProvider = () => {
  const dialog = useDialog();
  return (
    <div className="stack">
      <button className={button.Root} onClick={() => dialog.setOpen(true)}>
        대화상자 상태 {dialog.open ? 'open' : 'closed'}
      </button>
      <Dialog.RootProvider value={dialog}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.CloseTrigger aria-label="닫기">
                <XIcon />
              </Dialog.CloseTrigger>
              <Dialog.Title>외부에서 제어</Dialog.Title>
              <Dialog.Description>
                useDialog로 대화상자를 제어합니다.
              </Dialog.Description>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.RootProvider>
    </div>
  );
};
