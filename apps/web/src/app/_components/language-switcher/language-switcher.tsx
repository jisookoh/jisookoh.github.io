'use client';

import { useLocale, useTranslations } from 'next-intl';

import { localeNames, locales } from '@/i18n/locales';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { languageSwitcherStyles as styles } from './language-switcher.styles';

export function LanguageSwitcher() {
  const currentLocale = useLocale();
  const t = useTranslations('common');
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav aria-label={t('language')} className={styles.root}>
      {locales.map((locale) => (
        <Link
          prefetch={false}
          aria-current={currentLocale === locale ? 'true' : undefined}
          className={styles.link}
          href={pathname}
          hrefLang={locale}
          key={locale}
          lang={locale}
          locale={locale}
          onClick={(event) => {
            if (
              event.button !== 0 ||
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey
            )
              return;
            const suffix = `${window.location.search}${window.location.hash}`;
            if (!suffix) return;
            event.preventDefault();
            router.replace(`${pathname}${suffix}`, { locale });
          }}
        >
          {localeNames[locale]}
        </Link>
      ))}
    </nav>
  );
}
