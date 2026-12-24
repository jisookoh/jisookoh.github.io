import { categories, dictionary, keywords, normalize, type Entry } from './dictionary';
import type { CatalogListItem } from './catalog-list.types';

export function buildCatalogListData(): {
  items: CatalogListItem[];
  groups: Record<string, string[]>;
} {
  const items: CatalogListItem[] = dictionary.map((entry: Entry) => ({
    id: entry.id,
    title: entry.title,
    english: entry.english,
    searchText: [
      entry.title,
      entry.english,
      entry.id,
      entry.description,
      keywords[entry.id] ?? '',
    ]
      .map(normalize)
      .join(' '),
    examples: entry.examples.map((example) => ({
      id: example.id,
      title: example.title,
    })),
  }));

  const groups: Record<string, string[]> = Object.fromEntries(
    Object.entries(categories).map(([name, group]) => [name, group.split(' ')]),
  );

  return { items, groups };
}
