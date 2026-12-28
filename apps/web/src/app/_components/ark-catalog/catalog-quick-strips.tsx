'use client';
import { useTranslations } from 'next-intl';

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
  const t = useTranslations('page');
  const strips = [
    {
      title: t('favorites'),
      entries: favoriteEntries,
      icon: <Star size={14} aria-hidden fill="#f59e0b" color="#f59e0b" />,
    },
    { title: t('recent'), entries: recentEntries, icon: <Clock size={14} aria-hidden /> },
  ];
  return strips.map(({ title, entries, icon }) => (
    <Skeleton.Root key={title} asChild loading={!storageReady}>
      <section className={s.quickStrip} aria-label={title}>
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
            <span className={s.quickEmpty}>{t('empty', { title })}</span>
          )}
        </div>
      </section>
    </Skeleton.Root>
  ));
}
