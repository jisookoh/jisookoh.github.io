'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Toc } from '@repo/ui/toc';
import { css, cx } from '@repo/styled-system/css';
import type { CSSProperties } from 'react';
import { useRef } from 'react';
import styles from '../../styles/toc';
import { useScopedItems } from './use-scoped-items';
const baseItems = [
  { value: '07-overview', depth: 2, label: '개요', lines: 10 },
  { value: '07-installation', depth: 2, label: '설치', lines: 8 },
  { value: '07-package-manager', depth: 3, label: '패키지 관리자', lines: 12 },
  { value: '07-peer-dependencies', depth: 3, label: '동료 의존성', lines: 6 },
  { value: '07-usage', depth: 2, label: '사용법', lines: 14 },
  { value: '07-server-components', depth: 3, label: '서버 컴포넌트', lines: 9 },
  { value: '07-styling', depth: 3, label: '스타일', lines: 11 },
  { value: '07-theming', depth: 4, label: '테마 설정', lines: 7 },
  { value: '07-api-reference', depth: 2, label: 'API 문서', lines: 12 },
];
// h2 sits at level 0; deeper headings step in, clamped so h5+ share h4's indent
const BASE = 8;
const RAIL_STEP = 8;
const TEXT_STEP = 12;
const MAX_LEVEL = 2;
// the rail overlaps the row above by BRIDGE px so the turn can straddle the boundary
const BRIDGE = 6;
const levelOf = (depth: number) => Math.min(Math.max(depth - 2, 0), MAX_LEVEL);
const lineOffset = (depth: number) => BASE + levelOf(depth) * RAIL_STEP;
const textOffset = (depth: number) => BASE + (levelOf(depth) + 1) * TEXT_STEP;
const Rail = (props: {
  depth: number;
  prevDepth?: number | undefined;
  nextDepth?: number | undefined;
}) => {
  const { depth, prevDepth = depth, nextDepth = depth } = props;
  const line = lineOffset(depth);
  const prevLine = lineOffset(prevDepth);
  const nextLine = lineOffset(nextDepth);
  const turns = prevLine !== line;
  return (
    <svg
      className={cx(
        styles.RailSvg,
        css({ top: '[-6px]', width: 'var(--rail-width)', height: 'var(--rail-height)' }),
      )}
      style={
        {
          '--rail-width': `${Math.max(prevLine, line) + 9}px`,
          '--rail-height': line === nextLine ? `calc(100% + ${BRIDGE}px)` : '100%',
        } as CSSProperties
      }
      aria-hidden="true"
    >
      {turns && (
        <path
          d={`M ${prevLine + 0.5} 0 C ${prevLine + 0.5} 8 ${line + 0.5} 4 ${line + 0.5} ${BRIDGE * 2}`}
          fill="none"
        />
      )}
      <line x1={line + 0.5} y1={turns ? BRIDGE * 2 : BRIDGE} x2={line + 0.5} y2="100%" />
    </svg>
  );
};
export const WithRail = () => {
  const items = useScopedItems(baseItems);
  const contentRef = useRef<HTMLElement | null>(null);
  return (
    <Toc.Root items={items} scrollEl={() => contentRef.current}>
      <Toc.Content
        aria-label="스크롤 가능한 문서 미리보기"
        tabIndex={0}
        ref={contentRef}
      >
        {items.map((item) => (
          <section key={item.value}>
            <h2 id={item.value} className={styles.Heading} data-depth={item.depth}>
              {item.label}
            </h2>
            <div className={styles.DummyText}>
              {Array.from({ length: item.lines }).map((_, i) => (
                <div key={i} className={styles.DummyLine} />
              ))}
            </div>
          </section>
        ))}
      </Toc.Content>

      <Toc.Nav>
        <Toc.Title>이 페이지의 목차</Toc.Title>
        <Toc.List>
          {items.map((item, index) => (
            <Toc.Item key={item.value} item={item}>
              <Toc.Link
                className={cx(
                  styles.RailLink,
                  css({ paddingInlineStart: 'var(--rail-text-offset)' }),
                )}
                href={`#${item.value}`}
                style={{ '--rail-text-offset': `${textOffset(item.depth)}px` } as CSSProperties}
              >
                <Rail
                  depth={item.depth}
                  prevDepth={items[index - 1]?.depth}
                  nextDepth={items[index + 1]?.depth}
                />
                {item.label}
              </Toc.Link>
            </Toc.Item>
          ))}
        </Toc.List>
      </Toc.Nav>
    </Toc.Root>
  );
};
