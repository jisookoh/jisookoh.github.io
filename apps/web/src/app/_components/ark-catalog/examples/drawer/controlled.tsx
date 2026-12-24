'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Drawer, type DrawerOpenChangeDetails } from '@repo/ui/drawer';
import { XIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
export const Controlled = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className={button.Root} onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Open'} 드로어
      </button>

      <Drawer.Root
        open={open}
        onOpenChange={(details: DrawerOpenChangeDetails) => setOpen(details.open)}
      >
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Grabber>
              <Drawer.GrabberIndicator />
            </Drawer.Grabber>
            <Drawer.Title>제어형 드로어</Drawer.Title>
            <p>상태 값에 따라 드로어를 열고 닫습니다.</p>
            <Drawer.CloseTrigger aria-label="닫기">
              <XIcon />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </>
  );
};
