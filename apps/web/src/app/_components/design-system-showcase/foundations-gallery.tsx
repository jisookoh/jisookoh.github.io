'use client';
import { useLocale, useTranslations } from 'next-intl';

import { useState } from 'react';

import { Avatar } from '@repo/ui/avatar';
import { Button } from '@repo/ui/button';
import { Callout } from '@repo/ui/callout';
import { Chips } from '@repo/ui/chips';
import { CodeEditor } from '@repo/ui/code-editor';
import { Info } from '@repo/ui/icons';
import { Marquee } from '@repo/ui/marquee';
import { Skeleton } from '@repo/ui/skeleton';
import { Table } from '@repo/ui/table';

import { showcaseStyles as styles } from './design-system-showcase.styles';
import { sizes, VariantLabel, ShowcaseCard, VariantRow } from './showcase-card';
import { showInteractionResult } from './showcase-feedback';

const buttonVisuals = ['solid', 'outline', 'ghost', 'danger', 'primary', 'success'] as const;
const tones = ['success', 'warning', 'danger', 'info'] as const;

const swatches = [
  { className: styles.swatchBackground, label: 'background' },
  { className: styles.swatchSurface, label: 'surface' },
  { className: styles.swatchElevated, label: 'elevatedSurface' },
  { className: styles.swatchInteractive, label: 'interactive' },
  { className: styles.swatchSuccess, label: 'successSurface' },
  { className: styles.swatchWarning, label: 'warningSurface' },
  { className: styles.swatchDanger, label: 'dangerSurface' },
  { className: styles.swatchInfo, label: 'infoSurface' },
] as const;

function CodeEditorDemo() {
  const t = useTranslations('variants');
  const codeExample = `<Button size="md" visual="primary">\n  ${t('demo.next')}\n</Button>`;
  const copyCode = () => {
    void navigator.clipboard
      .writeText(codeExample)
      .then(() => showInteractionResult(t('cards.code-editor.title'), t('demo.copied')))
      .catch(() => showInteractionResult(t('cards.code-editor.title'), t('demo.blocked')));
  };

  return (
    <CodeEditor.Root minWidth={420}>
      <CodeEditor.Header>
        <CodeEditor.Meta>
          <CodeEditor.WindowControls />
          <CodeEditor.Language>tsx</CodeEditor.Language>
        </CodeEditor.Meta>
        <CodeEditor.Actions>
          <Button onClick={copyCode} size="sm" visual="ghost">
            {t('demo.copy')}
          </Button>
        </CodeEditor.Actions>
      </CodeEditor.Header>
      <CodeEditor.View code={codeExample} label={t('demo.example')} />
    </CodeEditor.Root>
  );
}

function MarqueeDemo() {
  const t = useTranslations('variants');
  return (
    <Marquee.Root defaultPaused size="md" translations={{ root: 'Component updates' }}>
      <Marquee.Viewport>
        <Marquee.Content>
          {['Accessible', 'Composable', 'Typed', 'Responsive'].map((item) => (
            <Marquee.Item key={item}>{item}</Marquee.Item>
          ))}
        </Marquee.Content>
      </Marquee.Viewport>
      <Marquee.Context>
        {(api) => (
          <Button
            onClick={() => {
              api.togglePause();
              showInteractionResult(
                t('cards.marquee.title'),
                api.paused ? t('demo.play') : t('demo.pause'),
              );
            }}
            size="sm"
            visual="outline"
          >
            {api.paused ? t('demo.play') : t('demo.pause')}
          </Button>
        )}
      </Marquee.Context>
    </Marquee.Root>
  );
}

function TableDemo() {
  const locale = useLocale();
  const t = useTranslations('variants');
  const tableRows = [
    [t('cards.button.title'), t('demo.ready'), '18'],
    [t('cards.dialog.title'), t('demo.ready'), '3'],
    [t('cards.select.title'), t('demo.ready'), '6'],
  ] as const;

  const [sortDirection, setSortDirection] = useState<'ascending' | 'descending'>('ascending');
  const rows = [...tableRows].sort(([left], [right]) =>
    sortDirection === 'ascending'
      ? left.localeCompare(right, locale)
      : right.localeCompare(left, locale),
  );

  const toggleSort = () => {
    const nextDirection = sortDirection === 'ascending' ? 'descending' : 'ascending';
    setSortDirection(nextDirection);
    showInteractionResult(t('cards.table.title'), t('demo.sorted', { direction: nextDirection }));
  };

  return (
    <Table.Root maxWidth="720px" tableProps={{ 'aria-label': t('demo.caption') }}>
      <Table.Caption>{t('demo.caption')}</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell onSortClick={toggleSort} sortDirection={sortDirection}>
            {t('demo.component')}
          </Table.HeaderCell>
          <Table.HeaderCell>{t('demo.status')}</Table.HeaderCell>
          <Table.HeaderCell align="end">{t('demo.variants')}</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(([component, status, variants]) => (
          <Table.Row key={component}>
            <Table.Cell>{component}</Table.Cell>
            <Table.Cell>{status}</Table.Cell>
            <Table.Cell align="end">{variants}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}

export function FoundationsGallery() {
  const t = useTranslations('variants');
  return (
    <>
      <ShowcaseCard id="color-tokens">
        <div className={styles.swatchGrid}>
          {swatches.map((swatch) => (
            <div className={`${styles.swatch} ${swatch.className}`} key={swatch.label}>
              <span className={styles.swatchLabel}>{swatch.label}</span>
            </div>
          ))}
        </div>
      </ShowcaseCard>

      <ShowcaseCard id="button" interactive>
        {buttonVisuals.map((visual) => (
          <VariantRow key={visual} label={visual}>
            {sizes.map((size) => (
              <Button
                key={size}
                onClick={() =>
                  showInteractionResult(
                    t('cards.button.title'),
                    t('demo.clicked', { variant: visual + ' / ' + size }),
                  )
                }
                size={size}
                visual={visual}
              >
                <VariantLabel value={size} />
              </Button>
            ))}
          </VariantRow>
        ))}
        <VariantRow label="state">
          <Button disabled>{t('labels.disabled')}</Button>
          <Button isLoading>{t('demo.busy')}</Button>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard id="chips">
        {tones.map((tone) => (
          <VariantRow key={tone} label={tone}>
            {sizes.map((size) => (
              <Chips key={size} size={size} tone={tone === 'danger' ? 'error' : tone}>
                <VariantLabel value={size} />
              </Chips>
            ))}
          </VariantRow>
        ))}
      </ShowcaseCard>

      <ShowcaseCard id="skeleton">
        <VariantRow label="pulse">
          <Skeleton className={styles.skeletonCircle} shape="circle" />
          <Skeleton className={styles.skeletonRectangle} shape="rounded" />
          <Skeleton className={styles.skeletonSquare} shape="square" />
        </VariantRow>
        <VariantRow label="static">
          <Skeleton animation="none" className={styles.skeletonLine} shape="rounded" />
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard id="avatar">
        {(['circle', 'rounded'] as const).map((shape) => (
          <VariantRow key={shape} label={shape}>
            {sizes.map((size) => (
              <Avatar.Root key={size} shape={shape} size={size}>
                <Avatar.Fallback>{size.toUpperCase()}</Avatar.Fallback>
              </Avatar.Root>
            ))}
          </VariantRow>
        ))}
      </ShowcaseCard>

      <ShowcaseCard id="callout">
        {tones.map((tone) => (
          <Callout.Root key={tone} tone={tone} visual={tone === 'info' ? 'outline' : 'solid'}>
            <Callout.Icon>
              <Info aria-hidden />
            </Callout.Icon>
            <Callout.Title>
              <VariantLabel value={tone} />
            </Callout.Title>
            <Callout.Description>{t('demo.action')}</Callout.Description>
          </Callout.Root>
        ))}
      </ShowcaseCard>

      <ShowcaseCard id="code-editor" interactive>
        <CodeEditorDemo />
      </ShowcaseCard>

      <ShowcaseCard id="marquee" interactive>
        <MarqueeDemo />
      </ShowcaseCard>

      <ShowcaseCard id="table" interactive>
        <TableDemo />
      </ShowcaseCard>
    </>
  );
}
