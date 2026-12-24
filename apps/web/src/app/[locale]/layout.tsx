import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';

import { isLocale, languageTags, locales } from '@/i18n';
import { loadMessages, selectClientMessages } from '@/i18n/messages';
import { AppModalProvider } from '../_components/app-modal-provider';
import { AppQueryProvider } from '../_components/app-query-provider';
import { AppToastProvider } from '../_components/app-toast-provider';
import { AppUiProvider } from '../_components/app-ui-provider';

import '../globals.css';

type LayoutProps = Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>;

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<LayoutProps, 'children'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return { title: t('title'), description: t('description') };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={languageTags[locale]}>
      <body>
        <NextIntlClientProvider
          locale={locale}
          messages={selectClientMessages(await loadMessages(locale))}
          timeZone="Asia/Seoul"
        >
          <AppUiProvider>
            <AppQueryProvider>
              {children}
              <AppModalProvider />
              <AppToastProvider />
            </AppQueryProvider>
          </AppUiProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
