'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { NavigationMenu } from '@repo/ui/navigation-menu';
import { ChevronRightIcon } from '@repo/ui/icons';
import styles from '../../styles/navigation-menu-vertical';
export const Vertical = () => (
  <NavigationMenu.Root orientation="vertical">
    <NavigationMenu.List>
      <NavigationMenu.Item value="products">
        <NavigationMenu.Trigger>
          제품
          <span className={styles.TriggerIcon}>
            <ChevronRightIcon />
          </span>
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <NavigationMenu.Link href="#analytics">
            분석
          </NavigationMenu.Link>
          <NavigationMenu.Link href="#commerce">
            상거래
          </NavigationMenu.Link>
          <NavigationMenu.Link href="#payments">
            결제
          </NavigationMenu.Link>
        </NavigationMenu.Content>
      </NavigationMenu.Item>

      <NavigationMenu.Item value="resources">
        <NavigationMenu.Trigger>
          자료
          <span className={styles.TriggerIcon}>
            <ChevronRightIcon />
          </span>
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <NavigationMenu.Link href="#blog">
            블로그
          </NavigationMenu.Link>
          <NavigationMenu.Link href="#changelog">
            변경 기록
          </NavigationMenu.Link>
          <NavigationMenu.Link href="#support">
            지원
          </NavigationMenu.Link>
        </NavigationMenu.Content>
      </NavigationMenu.Item>

      <NavigationMenu.Item value="docs">
        <NavigationMenu.Link href="#docs">
          문서
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
);
