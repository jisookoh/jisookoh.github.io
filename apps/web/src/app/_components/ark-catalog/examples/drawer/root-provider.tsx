'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Drawer, useDrawer } from '@repo/ui/drawer';
import { XIcon } from '@repo/ui/icons';
import button from '../../styles/button';
export const RootProvider = () => {
  const drawer = useDrawer({
    defaultSnapPoint: 0.5,
    snapPoints: [0.25, 0.5, 1],
  });
  return (
    <div className="stack">
      <div className="hstack">
        <button className={button.Root} onClick={() => drawer.setOpen(true)}>
          코드로 열기
        </button>
        <button className={button.Root} onClick={() => drawer.setSnapPoint(0.25)}>
          25%로 설정
        </button>
        <button className={button.Root} onClick={() => drawer.setSnapPoint(1)}>
          100%로 설정
        </button>
      </div>

      <Drawer.RootProvider value={drawer}>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Grabber>
              <Drawer.GrabberIndicator />
            </Drawer.Grabber>
            <Drawer.Title>루트 프로바이더로 만든 드로어</Drawer.Title>
            <p>useDrawer와 RootProvider로 제어합니다.</p>
            <p>현재 위치: {drawer.snapPoint}</p>
            <Drawer.CloseTrigger aria-label="닫기">
              <XIcon />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.RootProvider>
    </div>
  );
};
