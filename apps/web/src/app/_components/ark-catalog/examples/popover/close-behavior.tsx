'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
export const CloseBehavior = () => (
  <Popover.Root closeOnEscape closeOnInteractOutside>
    <Popover.Trigger>눌러 보세요</Popover.Trigger>
    <Portal>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.CloseTrigger aria-label="닫기">
            <XIcon />
          </Popover.CloseTrigger>
          <Popover.Title>빠른 작업</Popover.Title>
          <Popover.Description>
            Esc를 누르거나 바깥을 클릭하면 닫힙니다.
          </Popover.Description>
        </Popover.Content>
      </Popover.Positioner>
    </Portal>
  </Popover.Root>
);
