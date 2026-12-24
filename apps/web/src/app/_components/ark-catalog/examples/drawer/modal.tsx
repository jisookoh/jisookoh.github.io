'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Drawer } from '@repo/ui/drawer';
import { XIcon } from '@repo/ui/icons';
export const Modal = () => (
  <Drawer.Root modal>
    <Drawer.Trigger>열기</Drawer.Trigger>
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Grabber>
          <Drawer.GrabberIndicator />
        </Drawer.Grabber>
        <Drawer.Title>모달 드로어</Drawer.Title>
        <Drawer.CloseTrigger aria-label="닫기">
          <XIcon />
        </Drawer.CloseTrigger>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
);
