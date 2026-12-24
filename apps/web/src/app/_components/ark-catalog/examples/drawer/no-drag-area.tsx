'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Drawer } from '@repo/ui/drawer';
import { XIcon } from '@repo/ui/icons';
export const NoDragArea = () => (
  <Drawer.Root>
    <Drawer.Trigger>열기</Drawer.Trigger>
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Grabber>
          <Drawer.GrabberIndicator />
        </Drawer.Grabber>
        <Drawer.Title>드로어 제목</Drawer.Title>
        <p data-no-drag>이 영역에서는 드래그할 수 없습니다.</p>
        <Drawer.CloseTrigger aria-label="닫기">
          <XIcon />
        </Drawer.CloseTrigger>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
);
