'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { NavigationMenu } from '@repo/ui/navigation-menu';
import {
  AccessibilityIcon,
  ChevronDownIcon,
  ClapperboardIcon,
  LayersIcon,
  ListChecksIcon,
  PaletteIcon,
  RocketIcon,
  SparklesIcon,
} from '@repo/ui/icons';
import styles from '../../styles/navigation-menu-viewport';
const overviewSections = [
  {
    label: '시작하기',
    links: [
      { href: '#quick-start', title: '빠른 시작', description: '설치와 구성', icon: RocketIcon },
      {
        href: '#styling',
        title: '스타일',
        description: 'CSS와 스타일 유틸리티',
        icon: PaletteIcon,
      },
    ],
  },
  {
    label: '배우기',
    links: [
      {
        href: '#accessibility',
        title: '접근성',
        description: '키보드와 ARIA 지원',
        icon: AccessibilityIcon,
      },
      {
        href: '#releases',
        title: '출시 기록',
        description: 'Ark UI의 새로운 기능',
        icon: SparklesIcon,
      },
    ],
  },
];
const guideLinks = [
  {
    href: '#animation',
    title: '애니메이션',
    description: 'CSS 또는 JavaScript',
    icon: ClapperboardIcon,
  },
  { href: '#composition', title: '조합', description: '부품 교체와 조합', icon: LayersIcon },
  {
    href: '#forms',
    title: '입력 양식',
    description: '기본 폼과 라이브러리 연동',
    icon: ListChecksIcon,
  },
];
export const Viewport = () => (
  <div className={styles.Frame}>
    <NavigationMenu.Root>
      <NavigationMenu.List>
        <NavigationMenu.Item value="overview">
          <NavigationMenu.Trigger>
            개요
            <span className={styles.TriggerIcon}>
              <ChevronDownIcon />
            </span>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <div className={styles.MenuColumns}>
              {overviewSections.map((section) => (
                <div key={section.label} className={styles.MenuSection}>
                  <span className={styles.MenuLabel}>{section.label}</span>
                  {section.links.map((item) => (
                    <NavigationMenu.Link
                      key={item.href}
                      href={item.href}
                    >
                      <span className={styles.LinkIcon}>
                        <item.icon />
                      </span>
                      <span className={styles.LinkCopy}>
                        <span className={styles.LinkTitle}>{item.title}</span>
                        <span className={styles.LinkDescription}>{item.description}</span>
                      </span>
                    </NavigationMenu.Link>
                  ))}
                </div>
              ))}
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="guides">
          <NavigationMenu.Trigger>
            안내서
            <span className={styles.TriggerIcon}>
              <ChevronDownIcon />
            </span>
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <div className={styles.MenuSection} data-single="">
              <span className={styles.MenuLabel}>안내서</span>
              {guideLinks.map((item) => (
                <NavigationMenu.Link key={item.href} href={item.href}>
                  <span className={styles.LinkIcon}>
                    <item.icon />
                  </span>
                  <span className={styles.LinkCopy}>
                    <span className={styles.LinkTitle}>{item.title}</span>
                    <span className={styles.LinkDescription}>{item.description}</span>
                  </span>
                </NavigationMenu.Link>
              ))}
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="docs">
          <NavigationMenu.Link href="https://ark-ui.com">
            문서
          </NavigationMenu.Link>
        </NavigationMenu.Item>

        <NavigationMenu.Indicator>
          <NavigationMenu.Arrow />
        </NavigationMenu.Indicator>
      </NavigationMenu.List>

      <NavigationMenu.ViewportPositioner align="start">
        <NavigationMenu.Viewport />
      </NavigationMenu.ViewportPositioner>
    </NavigationMenu.Root>
  </div>
);
