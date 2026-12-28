import type { AbstractIntlMessages } from 'next-intl';
import { cache } from 'react';

import type { Locale } from './locales';

export const loadMessages = cache(async (locale: Locale): Promise<AbstractIntlMessages> => {
  return (await import(`../../messages/web/${locale}.json`)).default;
});

// Metadata and not-found text stay on the server.
export function selectClientMessages(messages: AbstractIntlMessages): AbstractIntlMessages {
  const clientMessages: AbstractIntlMessages = {};
  for (const namespace of ['common', 'apiErrors', 'errorPage']) {
    const value = messages[namespace];
    if (value !== undefined) clientMessages[namespace] = value;
  }
  return clientMessages;
}

export type ThumbnailLabels = typeof import('../../messages/thumbnails/ko.json');
export const loadThumbnails = async (locale: Locale): Promise<ThumbnailLabels> =>
  (await import(`../../messages/thumbnails/${locale}.json`)).default;

export const loadHome = cache(
  async (locale: Locale): Promise<typeof import('../../messages/home/ko.json')> =>
    (await import(`../../messages/home/${locale}.json`)).default,
);

export const loadDetail = cache(
  async (locale: Locale): Promise<typeof import('../../messages/detail/ko.json')> =>
    (await import(`../../messages/detail/${locale}.json`)).default,
);

export const loadComponentLabels = cache(
  async (locale: Exclude<Locale, 'ko'>): Promise<typeof import('../../messages/catalog/en.json')> =>
    (await import(`../../messages/catalog/${locale}.json`)).default,
);

export async function loadVariants(
  locale: Locale,
): Promise<typeof import('../../messages/variants/ko.json')> {
  const page = (await import(`../../messages/variants/${locale}.json`)).default;
  if (locale === 'ko') return page;
  const cards = Object.fromEntries(
    Object.entries(await loadComponentLabels(locale)).filter(
      ([id]) => id !== 'toc' && !id.startsWith('progress-'),
    ),
  );
  return { ...page, client: { ...page.client, cards: { ...cards, ...page.client.cards } } };
}

export type DetailLabels = Awaited<ReturnType<typeof loadDetail>>['server'];
