'use client';

import {
  AppQueryProvider as SharedAppQueryProvider,
  type AppQueryErrorContext,
} from '@repo/api-react-query';
import { createTranslator, useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, type PropsWithChildren } from 'react';
import { modalStore } from '@repo/hooks';

import { sessionExpiryController } from '@/api/client';
import { resolveErrorMessage } from '@/api/errors';
import { defaultLocale, isLocale } from '@/i18n/locales';
import { appToast } from '../app-toast-provider';

function replaceLocation(href: string): void {
  window.location.replace(href);
}

export function AppQueryProvider({ children }: PropsWithChildren) {
  const t = useTranslations();
  const requestedLocale = useLocale();
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;

  const translations = useRef({ t, locale });

  // The shared QueryClient is created once; its callback must read the current locale.
  useEffect(() => {
    translations.current = { t, locale };
  }, [t, locale]);

  const showApiError = useCallback(async ({ error }: AppQueryErrorContext) => {
    const { t: current, locale } = translations.current;
    const { key } = resolveErrorMessage(error);
    let description = current('apiErrors.requestFailed');
    if (key.startsWith('errors.')) {
      const messages = await import(`../../../../messages/errors/${locale}.json`)
        .then((m) => m.default)
        .catch(() => null);
      if (messages) {
        const translate = createTranslator({ locale, messages });
        if (translate.has(key)) description = translate(key);
      }
    } else if (current.has(key)) description = current(key);
    appToast.error({
      closable: true,
      description,
      placement: 'bottom-end',
      title: current('common.requestFailed'),
    });
  }, []);

  const notifySessionExpired = useCallback(async (): Promise<void> => {
    // Non-blocking notification: do not suspend the main thread with window.alert.
    const { t: current } = translations.current;
    await modalStore.confirm({
      cancelLabel: current('common.cancel'),
      confirmLabel: current('common.confirm'),
      description: current('apiErrors.sessionExpired'),
      title: current('common.requestFailed'),
    });
  }, []);

  return (
    <SharedAppQueryProvider
      loginPath={`/${locale}`}
      onError={showApiError}
      onSessionExpired={notifySessionExpired}
      redirect={replaceLocation}
      sessionExpiryController={sessionExpiryController}
    >
      {children}
    </SharedAppQueryProvider>
  );
}
