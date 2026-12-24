import type { AbstractIntlMessages } from 'next-intl';
import { cache } from 'react';

import type { Locale } from './locales';

export const loadMessages = cache(async (locale: Locale): Promise<AbstractIntlMessages> => {
  const [app, errors] = await Promise.all([
    import(`../../messages/web/${locale}.json`),
    import(`../../messages/errors/${locale}.json`),
  ]);

  return { ...app.default, ...errors.default };
});

// Server-only home/metadata/404 text does not need to be hydrated in the browser.
export function selectClientMessages(messages: AbstractIntlMessages): AbstractIntlMessages {
  const clientMessages: AbstractIntlMessages = {};
  for (const namespace of ['common', 'apiErrors', 'errors', 'errorPage']) {
    const value = messages[namespace];
    if (value !== undefined) clientMessages[namespace] = value;
  }
  return clientMessages;
}
