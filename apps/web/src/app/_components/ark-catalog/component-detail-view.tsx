import Link from 'next/link';
import { ArrowLeftIcon, ArrowUpRight } from '@repo/ui/icons';
import { catalogStyles as s } from './catalog.styles';
import { ExampleCard } from './example-card';
import { DetailPanels } from './detail-panels';
import { DetailActions } from './detail-actions';
import type { DetailPanelData } from './detail-panel-data';
import type { Entry } from './dictionary';

export function ComponentDetailView({
  locale,
  entry,
  panelData,
}: {
  locale: string;
  entry: Entry;
  panelData: DetailPanelData;
}) {
  return (
    <section className={s.detail}>
      {entry.id === 'image-cropper' && (
        <link
          rel="preload"
          as="image"
          href="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
        />
      )}
      <div className={s.detailTopBar}>
        <Link prefetch={false} className={s.link} href={`/${locale}`}>
          <ArrowLeftIcon aria-hidden size={17} />
          목록으로
        </Link>
        <DetailActions id={entry.id} />
      </div>
      <div>
        <h1 className={s.heading}>
          {entry.title} <span>{entry.english}</span>
        </h1>
        <p className={s.description}>{entry.description}</p>
      </div>
      <ExampleCard key={entry.id} entry={entry} />
      <DetailPanels data={panelData} locale={locale} />
      {entry.url && (
        <a href={entry.url} target="_blank" rel="noreferrer" className={s.link}>
          Ark UI 공식 문서
          <ArrowUpRight size={16} aria-hidden />
        </a>
      )}
    </section>
  );
}
