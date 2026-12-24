'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
export const Arrow = () => (
  <Popover.Root>
    <Popover.Trigger>눌러 보세요</Popover.Trigger>
    <Portal>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.Arrow>
            <Popover.ArrowTip />
          </Popover.Arrow>
          <Popover.CloseTrigger aria-label="닫기">
            <XIcon />
          </Popover.CloseTrigger>
          <Popover.Title>알림</Popover.Title>
          <Popover.Description>
            읽지 않은 메시지가 3개 있습니다.
          </Popover.Description>
        </Popover.Content>
      </Popover.Positioner>
    </Portal>
  </Popover.Root>
);
