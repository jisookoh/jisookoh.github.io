import type { Entry } from './dictionary';

export interface CatalogListItem {
  id: Entry['id'];
  title: string;
  english: string;
  searchText: string;
  examples: readonly { id: string; title: string }[];
}

export const normalizeQuery = (text: string) => text.toLowerCase().replace(/[\s_-]/g, '');

export function matchesListItem(item: CatalogListItem, query: string): boolean {
  const normalized = normalizeQuery(query);
  if (!normalized) return true;
  return (
    item.searchText.includes(normalized) ||
    item.examples.some((example) => normalizeQuery(example.title).includes(normalized))
  );
}
