'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Drawer } from '@repo/ui/drawer';
import { XIcon } from '@repo/ui/icons';
export const SwipeDirection = () => (
  <Drawer.Root swipeDirection="end">
    <Drawer.Trigger>오른쪽에서 열기</Drawer.Trigger>
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Title>오른쪽 드로어</Drawer.Title>
        <p>화면 오른쪽에서 열립니다.</p>
        <Drawer.CloseTrigger aria-label="닫기">
          <XIcon />
        </Drawer.CloseTrigger>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
);
