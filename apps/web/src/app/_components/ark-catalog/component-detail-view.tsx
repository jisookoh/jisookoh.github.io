import type { DetailLabels, ThumbnailLabels } from '@/i18n/messages';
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
  thumbnails,
  labels,
  panelData,
}: {
  locale: string;
  entry: Entry;
  thumbnails?: ThumbnailLabels | undefined;
  labels: DetailLabels;
  panelData: DetailPanelData;
}) {
  return (
    <section className={s.detail}>
      {entry.id === 'carousel' && (
        <link rel="preload" as="image" href="https://picsum.photos/seed/1/500/300" />
      )}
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
          {labels.back}
        </Link>
        <DetailActions id={entry.id} />
      </div>
      <div>
        <h1 className={s.heading}>
          {entry.title} {entry.title !== entry.english && <span>{entry.english}</span>}
        </h1>
        <p className={s.description}>{entry.description}</p>
      </div>
      <ExampleCard defaultSchema={panelData.schema} key={entry.id} entry={entry} />
      <DetailPanels thumbnails={thumbnails} labels={labels} data={panelData} locale={locale} />
      {entry.url && (
        <a href={entry.url} target="_blank" rel="noreferrer" className={s.link}>
          {labels.official}
          <ArrowUpRight size={16} aria-hidden />
        </a>
      )}
    </section>
  );
}
