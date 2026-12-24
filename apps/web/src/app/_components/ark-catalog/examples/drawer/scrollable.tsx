'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Drawer } from '@repo/ui/drawer';
import { XIcon } from '@repo/ui/icons';
import styles from '../../styles/drawer';

export const Scrollable = () => (
  <Drawer.Root>
    <Drawer.Trigger>열기</Drawer.Trigger>
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Grabber>
          <Drawer.GrabberIndicator />
        </Drawer.Grabber>
        <Drawer.Title>스크롤 가능한 드로어</Drawer.Title>
        <Drawer.CloseTrigger aria-label="드로어 닫기">
          <XIcon />
        </Drawer.CloseTrigger>
        <div className={styles.Scrollable}>
          {Array.from({ length: 50 }).map((_, index) => (
            <div key={index} className={styles.ScrollableItem}>
              항목 {index + 1}
            </div>
          ))}
        </div>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
);
