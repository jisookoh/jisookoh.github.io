'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Toc } from '@repo/ui/toc';
import styles from '../../styles/toc';
import { useScopedItems } from './use-scoped-items';
import { useRef } from 'react';
const baseItems = [
  { value: '06-step-validation', depth: 2, label: '검증 대기', lines: 5 },
  { value: '06-upload-progress', depth: 2, label: '파일 업로드 중', lines: 90 },
  { value: '06-deployment-sync', depth: 2, label: '서버 동기화 중', lines: 12 },
  { value: '06-build-pipeline', depth: 2, label: 'CI/CD 실행 중', lines: 105 },
  { value: '06-database-health', depth: 2, label: 'DB 연결 안정', lines: 3 },
];
export const WithIndicator = () => {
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
          <Toc.Indicator />
          {items.map((item) => (
            <Toc.Item key={item.value} item={item}>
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
