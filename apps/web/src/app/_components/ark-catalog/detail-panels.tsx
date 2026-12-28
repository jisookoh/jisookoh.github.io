import Link from 'next/link';
import { CalloutRoot, CalloutIcon, CalloutTitle, CalloutDescription } from '@repo/ui/callout';
import { Chips } from '@repo/ui/chips';
import { ArrowUpRight, Info, KeyboardIcon } from '@repo/ui/icons';
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from '@repo/ui/tabs';
import { catalogStyles as s } from './catalog.styles';
import type { DetailPanelData } from './detail-panel-data';
import { Thumbnail } from './thumbnail';

export function DetailPanels({ data, locale }: { data: DetailPanelData; locale: string }) {
  const { entryTitle, parts, propRows, shortcuts, a11y, comparisons } = data;

  return (
    <section className={s.detailDoc} aria-label="컴포넌트 상세 가이드">
      <TabsRoot lazyMount defaultValue="api" variant="line">
        <TabsList className={s.docTabList}>
          <TabsTrigger value="api">API &amp; 파트 구조</TabsTrigger>
          <TabsTrigger value="a11y">키보드 &amp; 접근성</TabsTrigger>
          {comparisons.length > 0 && (
            <TabsTrigger value="compare">비슷한 컴포넌트 ({comparisons.length})</TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="api" className={s.docTabContent}>
          <div className={s.docBlock}>
            <h3>기능 예제에서 쓰는 파트</h3>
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
              <h3>기본 예제 속성 · {data.scope}</h3>
              <div className={s.tableWrap}>
                <table className={s.apiTable}>
                  <thead>
                    <tr>
                      <th scope="col">미리보기</th>
                      <th scope="col">적용 API</th>
                      <th scope="col">타입</th>
                      <th scope="col">예제 기본값</th>
                      <th scope="col">설명</th>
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
            <p className={s.note}>이 컴포넌트는 기본 예제 구조로 사용됩니다.</p>
          )}
        </TabsContent>

        <TabsContent value="a11y" className={s.docTabContent}>
          <div className={s.docBlock}>
            <h3>
              <KeyboardIcon size={16} aria-hidden /> 키보드 조작
            </h3>
            <div className={s.tableWrap}>
              <table className={s.apiTable}>
                <thead>
                  <tr>
                    <th scope="col">키</th>
                    <th scope="col">동작</th>
                  </tr>
                </thead>
                <tbody>
                  {shortcuts.map((item) => (
                    <tr key={item.keys}>
                      <td>
                        <kbd className={s.kbdKey}>{item.keys}</kbd>
                      </td>
                      <td>{item.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={s.docBlock}>
            <h3>ARIA &amp; 시맨틱 정보</h3>
            <CalloutRoot tone="info" visual="outline">
              <CalloutIcon>
                <Info aria-hidden />
              </CalloutIcon>
              <CalloutTitle>role: {a11y.role}</CalloutTitle>
              <CalloutDescription>
                {a11y.note}
                <div className={s.chipWrap} style={{ marginTop: '0.5rem' }}>
                  {a11y.aria.map((attr) => (
                    <Chips key={attr} size="sm" tone="info">
                      {attr}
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
                      이동 <ArrowUpRight size={14} aria-hidden />
                    </span>
                  </div>
                  <Thumbnail id={item.otherId} />
                  <dl className={s.compareDl}>
                    <div>
                      <dt>{entryTitle}</dt>
                      <dd>{item.whenToUse}</dd>
                    </div>
                    <div>
                      <dt>{item.otherTitle}</dt>
                      <dd>{item.otherWhenToUse}</dd>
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
