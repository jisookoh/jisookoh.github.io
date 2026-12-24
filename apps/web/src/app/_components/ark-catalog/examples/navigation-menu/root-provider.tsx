'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { NavigationMenu, useNavigationMenu } from '@repo/ui/navigation-menu';
import { ChevronDownIcon } from '@repo/ui/icons';
import styles from '../../styles/navigation-menu';
export const RootProvider = () => {
  const navigationMenu = useNavigationMenu();
  return (
    <NavigationMenu.RootProvider value={navigationMenu}>
      <output>값: {navigationMenu.value}</output>
      <NavigationMenu.List>
        <NavigationMenu.Item value="features">
          <NavigationMenu.Trigger>
            주요 기능
            <span className={styles.TriggerIcon}>
              <ChevronDownIcon />
            </span>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#overview">
              개요
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#features">
              주요 기능
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="docs">
          <NavigationMenu.Trigger>
            문서
            <span className={styles.TriggerIcon}>
              <ChevronDownIcon />
            </span>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#introduction">
              소개
            </NavigationMenu.Link>
            <NavigationMenu.Link href="#installation">
              설치
            </NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="about">
          <NavigationMenu.Link href="#about">
            소개
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.RootProvider>
  );
};
