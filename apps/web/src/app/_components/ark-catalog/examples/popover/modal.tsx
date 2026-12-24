'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
export const Modal = () => (
  <Popover.Root modal>
    <Popover.Trigger>눌러 보세요</Popover.Trigger>
    <Portal>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.CloseTrigger aria-label="닫기">
            <XIcon />
          </Popover.CloseTrigger>
          <Popover.Title>작업 확인</Popover.Title>
          <Popover.Description>
            키보드 초점이 이 팝오버 안에서만 이동합니다.
          </Popover.Description>
        </Popover.Content>
      </Popover.Positioner>
    </Portal>
  </Popover.Root>
);
