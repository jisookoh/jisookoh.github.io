'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
export const Context = () => (
  <Dialog.Root>
    <Dialog.Trigger>대화상자 열기</Dialog.Trigger>
    <Portal>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.CloseTrigger aria-label="닫기">
            <XIcon />
          </Dialog.CloseTrigger>
          <Dialog.Title>상태</Dialog.Title>
          <Dialog.Description>
            <Dialog.Context>
              {(dialog) => <span>대화상자 상태 {dialog.open ? 'open' : 'closed'}</span>}
            </Dialog.Context>
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
