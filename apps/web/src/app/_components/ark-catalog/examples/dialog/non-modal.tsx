'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
export const NonModal = () => (
  <Dialog.Root modal={false}>
    <Dialog.Trigger>비모달 대화상자 열기</Dialog.Trigger>
    <Portal>
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.CloseTrigger aria-label="닫기">
            <XIcon />
          </Dialog.CloseTrigger>
          <Dialog.Title>비모달 대화상자</Dialog.Title>
          <Dialog.Description>
            창 바깥의 버튼과 입력란도 사용할 수 있습니다.
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
