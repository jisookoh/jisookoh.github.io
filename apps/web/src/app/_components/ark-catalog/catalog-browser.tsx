'use client';
import type { ThumbnailLabels } from '@/i18n/messages';
import { useTranslations } from 'next-intl';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { memo, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Button } from '@repo/ui/button';
import { ChevronRight, Star } from '@repo/ui/icons';
import { CatalogHero } from './catalog-hero';
import { matchesListItem, normalizeQuery, type CatalogListItem } from './catalog-list.types';
import { CatalogQuickStrips } from './catalog-quick-strips';
import { catalogStyles as s } from './catalog.styles';
import { Thumbnail } from './thumbnail';
import { parseCatalogHash } from './url-options';
import {
  FAVORITES_KEY,
  RECENT_KEY,
  toggleStorageListItem,
  useStorageList,
} from './use-storage-list';

const EMPTY_IDS: readonly string[] = [];

function resolveEntries(
  ids: readonly string[],
  itemMap: ReadonlyMap<string, CatalogListItem>,
): CatalogListItem[] {
  return ids
    .map((id) => itemMap.get(id))
    .filter((item): item is CatalogListItem => item !== undefined);
}

export function CatalogBrowser({
  thumbnails,
  locale,
  items,
  groups,
  art,
}: {
  thumbnails: ThumbnailLabels;
  locale: string;
  items: readonly CatalogListItem[];
  groups: Record<string, string[]>;
  art: ReactNode;
}) {
  const t = useTranslations('page');
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const filtersRef = useRef<HTMLElement>(null);

  const favorites = useStorageList(FAVORITES_KEY);
  const recent = useStorageList(RECENT_KEY);
  const storageReady = favorites !== null && recent !== null;

  useEffect(() => {
    const filters = filtersRef.current;
    const header = filters?.closest('main')?.querySelector('[data-catalog-header]');
    if (!filters || !header) return;
    const update = () => {
      filters.style.setProperty(
        '--catalog-header-height',
        `${header.getBoundingClientRect().height}px`,
      );
    };
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const rawHash = window.location.hash;
    if (!rawHash) return;
    const parsed = parseCatalogHash(rawHash);
    if (parsed.id && items.some((item) => item.id === parsed.id)) {
      router.replace(`/${locale}/components/${parsed.id}${rawHash}`);
    }
  }, [items, locale, router]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.key === '/' &&
        !event.ctrlKey &&
        !event.metaKey &&
        document.activeElement !== inputRef.current
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const itemMap = useMemo(
    () => new Map<string, CatalogListItem>(items.map((item) => [item.id, item])),
    [items],
  );
  const filtered = useMemo(
    () =>
      items.filter(
        (item) =>
          (category === '' || groups[category]?.includes(item.id)) && matchesListItem(item, query),
      ),
    [category, groups, items, query],
  );
  const favoriteIds = favorites ?? EMPTY_IDS;
  const favoriteEntries = useMemo(
    () => resolveEntries(favoriteIds, itemMap),
    [favoriteIds, itemMap],
  );
  const recentEntries = useMemo(
    () => resolveEntries(recent ?? EMPTY_IDS, itemMap),
    [recent, itemMap],
  );

  function search(value: string) {
    setQuery(value);
    setCategory('');
  }

  function openFirst() {
    const normalized = normalizeQuery(query);
    if (!normalized) return;
    const target =
      filtered.find((item) =>
        [item.title, item.english, item.id].some((v) => normalizeQuery(v) === normalized),
      ) ?? filtered[0];
    if (!target) return;
    const feature = target.examples.find((ex) => normalizeQuery(ex.title) === normalized);
    router.push(`/${locale}/components/${target.id}${feature ? `#${feature.id}` : ''}`);
  }

  return (
    <>
      <CatalogHero
        query={query}
        inputRef={inputRef}
        art={art}
        onSearch={search}
        onSubmit={openFirst}
      />
      {!query && (
        <CatalogQuickStrips
          locale={locale}
          storageReady={storageReady}
          favoriteEntries={favoriteEntries}
          recentEntries={recentEntries}
        />
      )}
      <nav ref={filtersRef} aria-label={t('categories')} className={s.filters}>
        {['', ...Object.keys(groups)].map((group) => (
          <Button
            key={group || t('all')}
            size="sm"
            visual="ghost"
            className={s.pill}
            aria-pressed={category === group}
            onClick={() => setCategory(group)}
          >
            {group || t('all')}
          </Button>
        ))}
      </nav>
      <div className={s.sectionHeader}>
        <h2 className={s.sectionTitle} aria-live="polite">
          {query ? t('results') : category === '' ? t('components') : category}
        </h2>
        <span className={s.sectionCount}>{t('count', { count: filtered.length })}</span>
      </div>
      <div className={s.cards}>
        {filtered.map((item, index) => (
          <CatalogCard
            thumbnails={thumbnails}
            key={item.id}
            item={item}
            index={index}
            locale={locale}
            isFav={favoriteIds.includes(item.id)}
          />
        ))}
      </div>
      {!filtered.length && (
        <div className={s.empty}>
          <p>{t('none')}</p>
          <Button visual="outline" onClick={() => search('')}>
            {t('showAll')}
          </Button>
        </div>
      )}
    </>
  );
}

const CatalogCard = memo(function CatalogCard({
  item,
  index,
  thumbnails,
  locale,
  isFav,
}: {
  item: CatalogListItem;
  index: number;
  thumbnails: ThumbnailLabels;
  locale: string;
  isFav: boolean;
}) {
  const t = useTranslations('page');
  return (
    <div className={s.cardWrap}>
      <button
        type="button"
        className={s.favBtn}
        aria-label={t(isFav ? 'remove' : 'add', { name: item.title })}
        aria-pressed={isFav}
        onClick={() => toggleStorageListItem(FAVORITES_KEY, item.id)}
      >
        <Star size={16} aria-hidden fill={isFav ? '#f59e0b' : 'none'} />
      </button>
      <Link
        prefetch={false}
        className={s.card}
        href={`/${locale}/components/${item.id}`}
        id={`card-${item.id}`}
      >
        <Thumbnail copy={thumbnails} id={item.id} />
        <div className={s.caption}>
          <div>
            <strong>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.title}
            </strong>
            {item.title !== item.english && <small>{item.english}</small>}
          </div>
          <ChevronRight size={18} aria-hidden />
        </div>
      </Link>
    </div>
  );
});
