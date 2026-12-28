'use client';
import { useTranslations } from 'next-intl';

import { useEffect, useState } from 'react';
import { Swap } from '@repo/ui/swap';
import { Toggle } from '@repo/ui/toggle';
import { catalogStyles as s } from './catalog.styles';

type ThemeMode = 'light' | 'dark';
const THEME_KEY = 'catalog-theme';

export function ThemeToggle() {
  const t = useTranslations('common');
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
      }
    } catch {}
  }, []);

  function handleThemeChange(pressed: boolean) {
    const next: ThemeMode = pressed ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  }

  return (
    <Toggle.Root
      size="sm"
      className={s.themeToggle}
      pressed={theme === 'dark'}
      onPressedChange={handleThemeChange}
      aria-label={theme === 'light' ? t('dark') : t('light')}
    >
      <Swap.Root swap={theme === 'dark'}>
        <Swap.Indicator type="off">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" fill="#fbbf24" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        </Swap.Indicator>
        <Swap.Indicator type="on">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="#60a5fa"
            stroke="#60a5fa"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </Swap.Indicator>
      </Swap.Root>
    </Toggle.Root>
  );
}
