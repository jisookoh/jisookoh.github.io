'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import dialog from '../../styles/dialog';
export const WithDialog = () => (
  <Dialog.Root>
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
            아래에서 프로필을 수정하세요.
          </Dialog.Description>
          <div className={dialog.Body}>
            <Popover.Root lazyMount unmountOnExit>
              <Popover.Trigger>추가 옵션</Popover.Trigger>
              <Portal>
                <Popover.Positioner>
                  <Popover.Content>
                    <Popover.Arrow>
                      <Popover.ArrowTip />
                    </Popover.Arrow>
                    <Popover.CloseTrigger aria-label="닫기">
                      <XIcon />
                    </Popover.CloseTrigger>
                    <Popover.Title>추가 설정</Popover.Title>
                    <Popover.Description>
                      대화상자 위에 팝오버가 표시됩니다.
                    </Popover.Description>
                  </Popover.Content>
                </Popover.Positioner>
              </Portal>
            </Popover.Root>
          </div>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
