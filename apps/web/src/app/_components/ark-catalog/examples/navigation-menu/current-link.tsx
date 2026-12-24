'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { NavigationMenu } from '@repo/ui/navigation-menu';
import { ChevronDownIcon } from '@repo/ui/icons';
import styles from '../../styles/navigation-menu';
export const CurrentLink = () => (
  <NavigationMenu.Root>
    <NavigationMenu.List>
      <NavigationMenu.Item value="home">
        <NavigationMenu.Link href="#home" current>
          홈
        </NavigationMenu.Link>
      </NavigationMenu.Item>

      <NavigationMenu.Item value="products">
        <NavigationMenu.Trigger>
          제품
          <span className={styles.TriggerIcon}>
            <ChevronDownIcon />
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

      <NavigationMenu.Item value="about">
        <NavigationMenu.Link href="#about">
          소개
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
);
