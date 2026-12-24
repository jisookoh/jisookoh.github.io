'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const Controlled = () => {
  const [open, setOpen] = useState(false);
  return (
    <Popover.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
      <Popover.Trigger>눌러 보세요</Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content>
            <Popover.CloseTrigger aria-label="닫기">
              <XIcon />
            </Popover.CloseTrigger>
            <Popover.Title>팀원</Popover.Title>
            <Popover.Description>
              함께 작업할 동료를 초대하세요.
            </Popover.Description>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};
