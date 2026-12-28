import type { DetailLabels, ThumbnailLabels } from '@/i18n/messages';
import Link from 'next/link';
import { CalloutRoot, CalloutIcon, CalloutTitle, CalloutDescription } from '@repo/ui/callout';
import { Chips } from '@repo/ui/chips';
import { ArrowUpRight, Info, KeyboardIcon } from '@repo/ui/icons';
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from '@repo/ui/tabs';
import { catalogStyles as s } from './catalog.styles';
import type { DetailPanelData } from './detail-panel-data';
import { Thumbnail } from './thumbnail';

export function DetailPanels({
  thumbnails,
  labels,
  data,
  locale,
}: {
  thumbnails?: ThumbnailLabels | undefined;
  labels: DetailLabels;
  data: DetailPanelData;
  locale: string;
}) {
  const { entryTitle, parts, propRows, shortcuts, a11y, comparisons } = data;

  return (
    <section className={s.detailDoc} id="component-guide" aria-label={labels.guide}>
      <TabsRoot lazyMount defaultValue="api" variant="line">
        <TabsList className={s.docTabList}>
          <TabsTrigger value="api">{labels.api}</TabsTrigger>
          <TabsTrigger value="a11y">{labels.access}</TabsTrigger>
          {comparisons.length > 0 && (
            <TabsTrigger value="compare">
              {labels.compare} ({comparisons.length})
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="api" className={s.docTabContent}>
          <div className={s.docBlock}>
            <h3>{labels.parts}</h3>
            <div className={s.chipWrap}>
              {parts.map((part) => (
                <Chips key={part} size="sm" tone="info">
                  {part}
                </Chips>
              ))}
            </div>
          </div>

          {propRows.length > 0 ? (
            <div className={s.docBlock}>
              <h3>
                {labels.props} · {data.scope}
              </h3>
              <div className={s.tableWrap}>
                <table className={s.apiTable}>
                  <thead>
                    <tr>
                      <th scope="col">{labels.preview}</th>
                      <th scope="col">{labels.binding}</th>
                      <th scope="col">{labels.type}</th>
                      <th scope="col">{labels.defaults}</th>
                      <th scope="col">{labels.description}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {propRows.map((row) => (
                      <tr key={row.name}>
                        <td>
                          <code>{row.name}</code>
                        </td>
                        <td>
                          <code>{row.binding}</code>
                        </td>
                        <td>
                          <code>{row.type}</code>
                        </td>
                        <td>
                          <code>{row.defaultValue}</code>
                        </td>
                        <td>{row.label}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <p className={s.note}>{labels.basic}</p>
          )}
        </TabsContent>

        <TabsContent value="a11y" className={s.docTabContent}>
          <div className={s.docBlock}>
            <h3>
              <KeyboardIcon size={16} aria-hidden /> {labels.keyboard}
            </h3>
            <div className={s.tableWrap}>
              <table className={s.apiTable}>
                <thead>
                  <tr>
                    <th scope="col">{labels.key}</th>
                    <th scope="col">{labels.action}</th>
                  </tr>
                </thead>
                <tbody>
                  {shortcuts.map((item) => (
                    <tr key={item.keys}>
                      <td>
                        <kbd className={s.kbdKey}>
                          {item.keys === 'digits' ? labels.guideText.digits : item.keys}
                        </kbd>
                      </td>
                      <td>{labels.guideText[item.action]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={s.docBlock}>
            <h3>{labels.aria}</h3>
            <CalloutRoot tone="info" visual="outline">
              <CalloutIcon>
                <Info aria-hidden />
              </CalloutIcon>
              <CalloutTitle>role: {a11y.role}</CalloutTitle>
              <CalloutDescription>
                {labels.guideText[a11y.note]}
                <div className={s.chipWrap} style={{ marginTop: '0.5rem' }}>
                  {a11y.aria.map((attr) => (
                    <Chips key={attr} size="sm" tone="info">
                      {attr === 'busy' ? labels.guideText.busy : attr}
                    </Chips>
                  ))}
                </div>
              </CalloutDescription>
            </CalloutRoot>
          </div>
        </TabsContent>

        {comparisons.length > 0 && (
          <TabsContent value="compare" className={s.docTabContent}>
            <div className={s.compareGrid}>
              {comparisons.map((item) => (
                <Link
                  prefetch={false}
                  key={item.otherId}
                  href={`/${locale}/components/${item.otherId}`}
                  className={s.compareCard}
                >
                  <div className={s.compareHeader}>
                    <strong>
                      {entryTitle} vs {item.otherTitle}
                    </strong>
                    <span className={s.compareLink}>
                      {labels.go} <ArrowUpRight size={14} aria-hidden />
                    </span>
                  </div>
                  {thumbnails && <Thumbnail copy={thumbnails} id={item.otherId} />}
                  <dl className={s.compareDl}>
                    <div>
                      <dt>{entryTitle}</dt>
                      <dd>{labels.guideText[item.whenToUse]}</dd>
                    </div>
                    <div>
                      <dt>{item.otherTitle}</dt>
                      <dd>{labels.guideText[item.otherWhenToUse]}</dd>
                    </div>
                  </dl>
                </Link>
              ))}
            </div>
          </TabsContent>
        )}
      </TabsRoot>
    </section>
  );
}
