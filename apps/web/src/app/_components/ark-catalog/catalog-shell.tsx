import { NextIntlClientProvider, useTranslations } from 'next-intl';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from '@repo/ui/icons';
import { LanguageSwitcher } from '../language-switcher';
import { catalogStyles as s } from './catalog.styles';
import { ThemeToggle } from './theme-toggle';

export function CatalogShell({
  locale,
  children,
  messages,
}: {
  locale: string;
  children: ReactNode;
  messages: Record<string, string>;
}) {
  const t = useTranslations('common');
  return (
    <main className={s.main}>
      <div className={s.shell}>
        <header className={s.bar} data-catalog-header>
          <Link prefetch={false} href={`/${locale}`} className={s.brand}>
            <span>
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M8.5 7.5C8.5 6.39543 9.39543 5.5 10.5 5.5H12.5C13.6046 5.5 14.5 6.39543 14.5 7.5V19.5H21.5C22.6046 19.5 23.5 20.3954 23.5 21.5V22.5C23.5 24.7091 21.7091 26.5 19.5 26.5H12.5C10.2909 26.5 8.5 24.7091 8.5 22.5V7.5Z"
                  fill="currentColor"
                />
                <circle cx="21.5" cy="11.5" r="3.6" fill="currentColor" opacity="0.65" />
              </svg>
            </span>
            Limpy
          </Link>
          <div className={s.row}>
            <ThemeToggle />
            <LanguageSwitcher />
            <Link prefetch={false} href={`/${locale}/variants`} className={s.link}>
              {t('variants')} <ArrowUpRight aria-hidden size={16} />
            </Link>
          </div>
        </header>
        <NextIntlClientProvider messages={{ page: messages }}>{children}</NextIntlClientProvider>
      </div>
    </main>
  );
}
