'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Toc } from '@repo/ui/toc';
import { useRef } from 'react';
import styles from '../../styles/toc';
import { useScopedItems } from './use-scoped-items';
const baseItems = [
  { value: '02-importance', depth: 2, label: '중요도', lines: 10 },
  { value: '02-integrations', depth: 2, label: '연동', lines: 12 },
  { value: '02-free-blocks', depth: 3, label: '무료 블록', lines: 8 },
  { value: '02-configuration', depth: 3, label: '설정', lines: 14 },
  { value: '02-api-reference', depth: 2, label: 'API 문서', lines: 10 },
  { value: '02-hooks', depth: 3, label: '훅', lines: 8 },
  { value: '02-components', depth: 3, label: '컴포넌트', lines: 12 },
  { value: '02-examples', depth: 2, label: '예제', lines: 10 },
];
export const Nested = () => {
  const items = useScopedItems(baseItems);
  const contentRef = useRef<HTMLElement | null>(null);
  return (
    <Toc.Root className={`${styles.Root}`} items={items} scrollEl={() => contentRef.current}>
      <Toc.Content
        aria-label="스크롤 가능한 문서 미리보기"
        tabIndex={0}
        ref={contentRef}
      >
        {items.map((item) => (
          <section key={item.value}>
            <h3 id={item.value} className={styles.Heading} data-depth={item.depth}>
              {item.label}
            </h3>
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
            <Toc.Item
              className={item.depth > 2 ? styles.ItemNested : styles.Item}
              key={item.value}
              item={item}
            >
              <Toc.Link href={`#${item.value}`}>
                {item.label}
              </Toc.Link>
            </Toc.Item>
          ))}
        </Toc.List>
      </Toc.Nav>
    </Toc.Root>
  );
};
