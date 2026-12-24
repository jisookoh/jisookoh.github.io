'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Swap } from '@repo/ui/swap';
import { css } from '@repo/styled-system/css';
import { PinIcon } from '@repo/ui/icons';
import button from '../../styles/button';
import { Toc } from '@repo/ui/toc';
import { useRef, useState } from 'react';
import styles from '../../styles/toc';
import { useScopedItems } from './use-scoped-items';
const baseItems = [
  { value: '05-analytics-dashboard', depth: 2, label: '실시간 분석', lines: 55 },
  { value: '05-cloud-storage', depth: 2, label: 'S3 클라우드 저장소', lines: 14 },
  { value: '05-automation-tools', depth: 2, label: '작업 자동화', lines: 32 },
  { value: '05-crm-integration', depth: 2, label: 'Salesforce 동기화', lines: 45 },
  { value: '05-report-generator', depth: 2, label: '맞춤 PDF 보고서', lines: 20 },
];
export const WithHover = () => {
  const items = useScopedItems(baseItems);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const expanded = hovered || pinned;
  const contentRef = useRef<HTMLElement | null>(null);
  return (
    <Toc.Root
      className={`${styles.Root} ${styles.HoverRoot}`}
      items={items}
      scrollEl={() => contentRef.current}
    >
      <div
        className={css({
          minWidth: '[0]',
          flex: '[1]',
          display: '[flex]',
          flexDirection: '[column]',
          gap: '[0.75rem]',
        })}
      >
        <button
          className={button.Root}
          type="button"
          aria-pressed={pinned}
          onClick={() => setPinned((value) => !value)}
        >
          <PinIcon aria-hidden="true" size={16} /> {pinned ? 'Unpin navigation' : 'Pin navigation'}
        </button>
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
      </div>
      <Toc.Nav
        data-expanded={expanded || undefined}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false);
        }}
      >
        <Swap.Root swap={expanded}>
          <Swap.Indicator type="off">
            {items.map((item) => (
              <Toc.Item item={item} key={item.value} />
            ))}
          </Swap.Indicator>
          <Swap.Indicator type="on">
            {items.map((item) => (
              <Toc.Item key={item.value} item={item}>
                <Toc.Link href={`#${item.value}`}>
                  {item.label}
                </Toc.Link>
              </Toc.Item>
            ))}
          </Swap.Indicator>
        </Swap.Root>
      </Toc.Nav>
    </Toc.Root>
  );
};
