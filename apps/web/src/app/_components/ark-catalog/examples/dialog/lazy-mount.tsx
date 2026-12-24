'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
export const LazyMount = () => (
  <Dialog.Root lazyMount unmountOnExit>
    <Dialog.Trigger>대화상자 열기</Dialog.Trigger>
    <Portal>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.CloseTrigger aria-label="닫기">
            <XIcon />
          </Dialog.CloseTrigger>
          <Dialog.Title>Lazy Loaded</Dialog.Title>
          <Dialog.Description>
            대화상자를 열 때만 내용을 불러오고 닫을 때 제거합니다.
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
