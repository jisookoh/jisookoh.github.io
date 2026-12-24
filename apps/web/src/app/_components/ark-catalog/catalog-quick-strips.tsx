'use client';

import Link from 'next/link';
import { Clock, Star } from '@repo/ui/icons';
import { Skeleton } from '@repo/ui/skeleton';
import type { CatalogListItem } from './catalog-list.types';
import { catalogStyles as s } from './catalog.styles';

export function CatalogQuickStrips({
  locale,
  storageReady,
  favoriteEntries,
  recentEntries,
}: {
  locale: string;
  storageReady: boolean;
  favoriteEntries: readonly CatalogListItem[];
  recentEntries: readonly CatalogListItem[];
}) {
  const strips = [
    {
      title: '즐겨찾기',
      entries: favoriteEntries,
      icon: <Star size={14} aria-hidden fill="#f59e0b" color="#f59e0b" />,
    },
    { title: '최근 본', entries: recentEntries, icon: <Clock size={14} aria-hidden /> },
  ];
  return strips.map(({ title, entries, icon }) => (
    <Skeleton.Root key={title} asChild loading={!storageReady}>
      <section className={s.quickStrip} aria-label={`${title} 컴포넌트`}>
        <div className={s.quickLabel}>
          {icon}
          {title}
        </div>
        <div className={s.quickItems}>
          {entries.length ? (
            entries.map((item) => (
              <Link
                prefetch={false}
                key={item.id}
                href={`/${locale}/components/${item.id}`}
                className={s.quickChip}
              >
                {item.title}
              </Link>
            ))
          ) : (
            <span className={s.quickEmpty}>{title} 컴포넌트가 없습니다.</span>
          )}
        </div>
      </section>
    </Skeleton.Root>
  ));
}
