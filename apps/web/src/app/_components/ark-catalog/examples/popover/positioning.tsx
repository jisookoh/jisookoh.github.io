'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
export const Positioning = () => (
  <Popover.Root
    positioning={{
      placement: 'left-start',
      offset: { mainAxis: 12, crossAxis: 12 },
      flip: ['right-start', 'bottom', 'top'],
    }}
  >
    <Popover.Trigger>눌러 보세요</Popover.Trigger>
    <Portal>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.CloseTrigger aria-label="닫기">
            <XIcon />
          </Popover.CloseTrigger>
          <Popover.Title>왼쪽 배치</Popover.Title>
          <Popover.Description>
            팝오버를 왼쪽에 표시합니다.
          </Popover.Description>
        </Popover.Content>
      </Popover.Positioner>
    </Portal>
  </Popover.Root>
);
