'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useMemo, type PropsWithChildren } from 'react';

import { UiLocaleProvider } from '@repo/ui/locale';
import { defaultLocale, isLocale, languageTags } from '@/i18n/locales';

export function AppUiProvider({ children }: PropsWithChildren) {
  const requestedLocale = useLocale();
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = useTranslations('common');
  const translations = useMemo(
    () => ({
      tableEmpty: t('tableEmpty'),
      tableSort: t('tableSort'),
      tableSortBy: (column: string) => t('tableSortBy', { column }),
    }),
    [t],
  );

  return (
    <UiLocaleProvider locale={languageTags[locale]} translations={translations}>
      {children}
    </UiLocaleProvider>
  );
}
