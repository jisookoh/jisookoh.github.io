'use client';

import {
  AppQueryProvider as SharedAppQueryProvider,
  type AppQueryErrorContext,
} from '@repo/api-react-query';
import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, type PropsWithChildren } from 'react';
import { modalStore } from '@repo/hooks';

import { purpleSessionExpiryController } from '@/api/client';
import { translateErrorMessage } from '@/api/errors';
import { defaultLocale, isLocale } from '@/i18n/locales';
import { appToast } from '../app-toast-provider';

function replaceLocation(href: string): void {
  window.location.replace(href);
}

export function AppQueryProvider({ children }: PropsWithChildren) {
  const t = useTranslations();
  const translations = useRef(t);
  const requestedLocale = useLocale();
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;

  // The shared QueryClient is created once; its callback must read the current locale.
  useEffect(() => {
    translations.current = t;
  }, [t]);

  const showApiError = useCallback(({ error }: AppQueryErrorContext): void => {
    const current = translations.current;
    appToast.error({
      closable: true,
      description: translateErrorMessage(error, current),
      placement: 'bottom-end',
      title: current('common.requestFailed'),
    });
  }, []);

  const notifySessionExpired = useCallback(async (): Promise<void> => {
    // Non-blocking notification: do not suspend the main thread with window.alert.
    const current = translations.current;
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
      sessionExpiryController={purpleSessionExpiryController}
    >
      {children}
    </SharedAppQueryProvider>
  );
}
