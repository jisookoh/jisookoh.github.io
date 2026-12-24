import { createTranslator } from 'next-intl';
import { describe, expect, it } from 'vitest';

import { errorMessageKeys } from '../api/errors/error-message-keys';
import { defaultLocale, locales } from './locales';
import { loadMessages, selectClientMessages } from './messages';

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
    const catalogs = await Promise.all(locales.map(loadMessages));
    for (const catalog of catalogs) {
      expect(Object.keys(flatten(catalog)).sort()).toEqual(
        Object.keys(flatten(catalogs[0]!)).sort(),
      );
    }
  });

  it('hydrates only namespaces used by client components', async () => {
    const messages = await loadMessages('ko');
    const client = selectClientMessages(messages);
    expect(Object.keys(client).sort()).toEqual(['apiErrors', 'common', 'errorPage', 'errors']);
    expect(client.common).toBe(messages.common);
    expect(client.home).toBeUndefined();
    expect(client.metadata).toBeUndefined();
  });

  it.each(locales)('resolves all messages and every OTC error key in %s', async (locale) => {
    const messages = await loadMessages(locale);
    const errors: unknown[] = [];
    const catalog = flatten(messages);
    for (const [key, message] of Object.entries(catalog)) {
      const t = createTranslator({
        locale,
        messages: { message },
        onError: (error) => errors.push(error),
      });
      expect(t('message', { column: 'Balance' }).trim(), key).not.toBe('');
      expect(t('message', { column: 'Balance' }), key).not.toBe('message');
    }
    for (const mapping of Object.values(errorMessageKeys)) {
      for (const key of Object.values(mapping))
        expect(Object.hasOwn(catalog, `errors.${key}`), key).toBe(true);
    }
    expect(errors).toEqual([]);
  });
});
