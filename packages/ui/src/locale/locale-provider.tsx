'use client';

import { LocaleProvider as ArkLocaleProvider } from '@ark-ui/react/locale';
import { createContext, useContext, type PropsWithChildren } from 'react';

export interface UiTranslations {
  readonly tableEmpty: string;
  readonly tableSort: string;
  readonly tableSortBy: (column: string) => string;
}

export interface UiLocaleProviderProps extends PropsWithChildren {
  readonly locale: string;
  readonly translations: UiTranslations;
}

const TranslationContext = createContext<UiTranslations>({
  tableEmpty: '데이터가 없습니다',
  tableSort: '정렬',
  tableSortBy: (column) => `${column} 정렬`,
});

export function UiLocaleProvider({ children, locale, translations }: UiLocaleProviderProps) {
  return (
    <ArkLocaleProvider locale={locale}>
      <TranslationContext.Provider value={translations}>{children}</TranslationContext.Provider>
    </ArkLocaleProvider>
  );
}

export function useUiTranslations(): UiTranslations {
  return useContext(TranslationContext);
}
