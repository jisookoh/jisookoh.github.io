import type { Locale } from '@/i18n';
import { categories, keywords, normalize, type Entry } from './dictionary';
import type { CatalogListItem } from './catalog-list.types';

export function buildCatalogListData(
  entries: readonly Entry[],
  groupLabels: Record<string, string>,
  locale: Locale,
): {
  items: CatalogListItem[];
  groups: Record<string, string[]>;
} {
  const items: CatalogListItem[] = entries.map((entry: Entry) => ({
    id: entry.id,
    title: entry.title,
    english: entry.english,
    searchText: [
      entry.title,
      entry.english,
      entry.id,
      entry.description,
      locale === 'ko' ? (keywords[entry.id] ?? '') : '',
    ]
      .map(normalize)
      .join(' '),
    examples: entry.examples.map((example) => ({
      id: example.id,
      title: example.title,
    })),
  }));

  const groups: Record<string, string[]> = Object.fromEntries(
    Object.entries(categories).map(([name, group]) => [
      groupLabels[name] ?? name,
      group.split(' '),
    ]),
  );

  return { items, groups };
}
