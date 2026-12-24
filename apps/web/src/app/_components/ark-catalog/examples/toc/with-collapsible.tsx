'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Collapsible } from '@repo/ui/collapsible';
import { Toc } from '@repo/ui/toc';
import { ChevronRightIcon } from '@repo/ui/icons';
import CollapsibleStyles from '../../styles/collapsible';
import styles from '../../styles/toc';
import { useScopedItems } from './use-scoped-items';
import { useRef } from 'react';
const baseItems = [
  { value: '04-overview', depth: 2, label: '개요', lines: 8 },
  { value: '04-prerequisites', depth: 2, label: '사전 준비', lines: 5 },
  { value: '04-quick-start', depth: 2, label: '빠른 시작', lines: 20 },
  { value: '04-commands', depth: 2, label: '기본 명령어', lines: 15 },
  { value: '04-troubleshooting', depth: 2, label: '문제 해결', lines: 12 },
];
export const WithCollapsible = () => {
  const items = useScopedItems(baseItems);
  const contentRef = useRef<HTMLElement | null>(null);
  return (
    <Toc.Root
      data-stacked
      items={items}
      scrollEl={() => contentRef.current}
    >
      <Collapsible.Root
        className={cx(
          CollapsibleStyles.Root,
          css({
            width: '[100%]',
          } as SystemStyleObject),
        )}
      >
        <Toc.Context>
          {({ activeItems }) => {
            const activeIndex = items.findIndex((i) => i.value === activeItems[0]?.value);
            const activeLabel = items[activeIndex]?.label ?? 'On this page';
            return (
              <Collapsible.Trigger>
                <span className={styles.TriggerContent}>
                  <Ring index={activeIndex} total={items.length} />
                  <span key={activeLabel} className={styles.TriggerLabel}>
                    {activeLabel}
                  </span>
                </span>
                <Collapsible.Indicator>
                  <ChevronRightIcon aria-hidden="true" size={18} />
                </Collapsible.Indicator>
              </Collapsible.Trigger>
            );
          }}
        </Toc.Context>
        <Collapsible.Content>
          <Toc.List>
            {items.map((item, index) => (
              <Toc.Item key={item.value} item={item}>
                <Toc.Link href={`#${item.value}`}>
                  <span className={styles.Number}>{String(index + 1).padStart(2, '0')}</span>
                  {item.label}
                </Toc.Link>
              </Toc.Item>
            ))}
          </Toc.List>
        </Collapsible.Content>
      </Collapsible.Root>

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
    </Toc.Root>
  );
};
const Ring = ({ index, total }: { index: number; total: number }) => {
  const progress = index >= 0 ? (index + 1) / total : 0;
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 36 36"
      aria-hidden="true"
      className={styles.ProgressRing}
    >
      <circle
        cx="18"
        cy="18"
        r="14"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="2.5"
      />
      <circle
        cx="18"
        cy="18"
        r="14"
        fill="none"
        pathLength="100"
        stroke="var(--demo-coral-solid)"
        strokeWidth="2.5"
        strokeDasharray={`${progress * 100} 100`}
        strokeLinecap="round"
        transform="rotate(-90 18 18)"
        className={css({
          transition: '[stroke-dasharray 0.4s ease-out]',
        } as SystemStyleObject)}
      />
      <text
        key={index}
        x="18"
        y="18"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="10"
        fontWeight="600"
        fill="currentColor"
        className={styles.ProgressIndexText}
      >
        {index >= 0 ? index + 1 : '—'}
      </text>
    </svg>
  );
};
