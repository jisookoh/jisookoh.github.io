import { createTranslator } from 'next-intl';
import { describe, expect, it } from 'vitest';

import { errorMessageKeys } from '../api/errors/error-message-keys';
import { defaultLocale, locales } from './locales';
import {
  loadThumbnails,
  loadHome,
  loadDetail,
  loadVariants,
  loadMessages,
  selectClientMessages,
} from './messages';

function flatten(value: object, prefix = ''): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const [key, item] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof item === 'string') entries[path] = item;
    else if (typeof item === 'object' && item !== null) Object.assign(entries, flatten(item, path));
  }
  return entries;
}

describe('app-local translation catalogs', () => {
  it('defaults to Korean and supports three catalogs with identical keys', async () => {
    expect(defaultLocale).toBe('ko');
    expect(locales).toEqual(['ko', 'en', 'zh']);
    const catalogs = await Promise.all(
      locales.map(async (locale) => ({
        shared: await loadMessages(locale),
        thumbnails: await loadThumbnails(locale),
        home: await loadHome(locale),
        detail: await loadDetail(locale),
        variants: await loadVariants(locale),
        errors: (await import(`../../messages/errors/${locale}.json`)).default,
      })),
    );
    for (const catalog of catalogs) {
      expect(Object.keys(flatten(catalog)).sort()).toEqual(
        Object.keys(flatten(catalogs[0]!)).sort(),
      );
    }
  });

  it('hydrates only namespaces used by client components', async () => {
    const messages = await loadMessages('ko');
    const client = selectClientMessages(messages);
    expect(Object.keys(client).sort()).toEqual(['apiErrors', 'common', 'errorPage']);
    expect(client.common).toBe(messages.common);
    expect(messages.errors).toBeUndefined();
    expect(messages.home).toBeUndefined();
    expect(messages.detail).toBeUndefined();
    expect(messages.variants).toBeUndefined();
    expect(client.metadata).toBeUndefined();
  });

  it.each(locales)('resolves all messages and every backend error key in %s', async (locale) => {
    const messages = await loadMessages(locale);
    const errors: unknown[] = [];
    const catalog = flatten({
      ...messages,
      home: (await loadHome(locale)).client,
      detail: (await loadDetail(locale)).client,
      variants: (await loadVariants(locale)).client,
      ...(await import(`../../messages/errors/${locale}.json`)).default,
    });
    for (const [key, message] of Object.entries(catalog)) {
      const t = createTranslator({
        locale,
        messages: { message },
        onError: (error) => errors.push(error),
      });
      const result = t('message', {
        column: 'Balance',
        name: 'Button',
        title: 'Favorites',
        count: 2,
        description: 'Description',
        options: '{}',
        target: 'Button',
        framework: 'React',
        type: 'info',
        direction: 'ascending',
        variant: 'solid',
      });
      expect(result.trim(), key).not.toBe('');
      expect(result, key).not.toBe('message');
    }
    for (const mapping of Object.values(errorMessageKeys)) {
      for (const key of Object.values(mapping))
        expect(Object.hasOwn(catalog, `errors.${key}`), key).toBe(true);
    }
    expect(errors).toEqual([]);
  });
});
