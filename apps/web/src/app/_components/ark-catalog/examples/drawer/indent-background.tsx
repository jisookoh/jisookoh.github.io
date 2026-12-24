'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Drawer } from '@repo/ui/drawer';
import { XIcon } from '@repo/ui/icons';
import styles from '../../styles/drawer-indent';
export const IndentBackground = () => (
  <Drawer.Stack>
    <div className={styles.Sandbox}>
      <Drawer.Root modal={false}>
        <Drawer.IndentBackground />
        <Drawer.Indent>
          <div className={styles.IndentCenter}>
            <Drawer.Trigger>드로어 열기</Drawer.Trigger>
          </div>
        </Drawer.Indent>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Grabber>
              <Drawer.GrabberIndicator />
            </Drawer.Grabber>
            <Drawer.Title>알림</Drawer.Title>
            <Drawer.Description>
              새 알림을 모두 확인했습니다.
            </Drawer.Description>
            <Drawer.CloseTrigger aria-label="닫기">
              <XIcon />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </div>
  </Drawer.Stack>
);
