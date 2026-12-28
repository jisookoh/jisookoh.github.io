'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { ScrollArea } from '@repo/ui/scroll-area';
import styles from '../../styles/scroll-area';
export const Nested = () => (
  <ScrollArea.Root
    className={cx(
      styles.Root,
      css({
        height: '[12rem]',
      } as SystemStyleObject),
    )}
  >
    <ScrollArea.Viewport aria-label="스크롤 가능한 콘텐츠 미리보기">
      <ScrollArea.Content>
        <p className={styles.Paragraph}>
          {'바깥 영역을 아래로 스크롤하면 별도의 스크롤 영역이 나타납니다. 두 영역은 스크롤 위치를 각각 기억합니다. '.repeat(5)}
        </p>
        <ScrollArea.Root
          className={cx(
            styles.Root,
            css({
              height: '[8rem]',
              width: '[100%]',
            } as SystemStyleObject),
          )}
        >
          <ScrollArea.Viewport
            aria-label="스크롤 가능한 콘텐츠 미리보기"
          >
            <ScrollArea.Content>
              <p className={styles.Paragraph}>
                {'여기는 안쪽 스크롤 영역입니다. 이 안에서 스크롤하면 바깥 영역의 위치를 유지하면서 나머지 글을 읽을 수 있습니다. '.repeat(5)}
              </p>
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="vertical">
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
);
