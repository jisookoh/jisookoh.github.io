'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Toc, useToc } from '@repo/ui/toc';
import { useRef } from 'react';
import styles from '../../styles/toc';
import { useScopedItems } from './use-scoped-items';
const baseItems = [
  { value: '03-introduction', depth: 2, label: '소개', lines: 12 },
  { value: '03-getting-started', depth: 2, label: '시작하기', lines: 10 },
  { value: '03-installation', depth: 2, label: '설치', lines: 8 },
  { value: '03-usage', depth: 2, label: '사용법', lines: 14 },
  { value: '03-conclusion', depth: 2, label: '마무리', lines: 10 },
];
export const RootProvider = () => {
  const items = useScopedItems(baseItems);
  const contentRef = useRef<HTMLElement | null>(null);
  const toc = useToc({
    items,
    scrollEl: () => contentRef.current,
  });
  return (
    <div
      className={cx(
        'vstack',
        css({
          width: '[100%]',
        } as SystemStyleObject),
      )}
    >
      <output>활성 항목: {JSON.stringify(toc.activeIds)}</output>
      <Toc.RootProvider value={toc}>
        <Toc.Content
          aria-label="스크롤 가능한 문서 미리보기"
          tabIndex={0}
          ref={contentRef}
        >
          {items.map((item) => (
            <section key={item.value} className={styles.Section}>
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
            {items.map((item) => (
              <Toc.Item key={item.value} item={item}>
                <Toc.Link href={`#${item.value}`}>
                  {item.label}
                </Toc.Link>
              </Toc.Item>
            ))}
          </Toc.List>
        </Toc.Nav>
      </Toc.RootProvider>
    </div>
  );
};
