'use client';
import { useTranslations } from 'next-intl';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Button } from '@repo/ui/button';
import { RotateCcw } from '@repo/ui/icons';
import { catalogStyles as styles } from './catalog.styles';
import type { Entry } from './dictionary';
import { buildDetailHash, parseDetailHash } from './url-options';
import { recordRecentItem } from './use-storage-list';
import type { ExampleOptions, OptionSchema } from './options';

function PickerSkeleton() {
  return <div className={styles.pickerSkeleton} aria-hidden />;
}

function PanelSkeleton() {
  const t = useTranslations('page');
  return <div className={styles.codeSkeleton} role="status" aria-label={t('loading')} />;
}

const ExamplePicker = dynamic(() => import('./example-panels').then((m) => m.ExamplePicker), {
  ssr: false,
  loading: PickerSkeleton,
});
const PreviewBody = dynamic(() => import('./example-panels').then((m) => m.PreviewBody), {
  ssr: false,
  loading: PanelSkeleton,
});
const CodePane = dynamic(() => import('./example-panels').then((m) => m.CodePane), {
  ssr: false,
  loading: PanelSkeleton,
});

export function ExampleCard({
  entry,
  defaultSchema,
}: {
  entry: Entry;
  defaultSchema: OptionSchema | undefined;
}) {
  const t = useTranslations('page');
  const [hash, setHash] = useState('');
  const { exampleId, options: selectedOptions } = parseDetailHash(hash, entry.id);
  useEffect(() => {
    recordRecentItem(entry.id);
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [entry.id]);
  const example = entry.examples.find((item) => item.id === exampleId) ?? entry.examples[0];
  const schema = example === entry.examples[0] ? defaultSchema : undefined;
  const [revision, setRevision] = useState(0);
  function select(id: string, next?: ExampleOptions, defaults?: ExampleOptions) {
    const nextHash = buildDetailHash(id, next, defaults, entry.examples[0].id);
    const url = nextHash || window.location.pathname + window.location.search;
    window.history.replaceState(window.history.state, '', url);
    setHash(nextHash);
  }
  return (
    <div className={styles.workspace}>
      <section className={styles.pane}>
        <div className={styles.tools}>
          <h2>{t('preview')}</h2>
          <Button
            size="sm"
            visual="ghost"
            onClick={() => {
              select(example.id);
              setRevision((v) => v + 1);
            }}
          >
            <RotateCcw size={16} aria-hidden />
            {t('reset')}
          </Button>
        </div>

        <ExamplePicker entry={entry} example={example} select={select} />

        {example.description && <p className={styles.note}>{example.description}</p>}

        <PreviewBody
          entry={entry}
          schema={schema}
          example={example}
          selectedOptions={selectedOptions}
          select={select}
          revision={revision}
        />
      </section>

      <CodePane schema={schema} entry={entry} example={example} selectedOptions={selectedOptions} />
    </div>
  );
}
