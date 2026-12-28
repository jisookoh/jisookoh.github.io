'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { ScrollArea } from '@repo/ui/scroll-area';
import styles from '../../styles/scroll-area';
export const Horizontal = () => (
  <ScrollArea.Root
    className={cx(
      styles.Root,
      css({
        height: '[auto]',
      } as SystemStyleObject),
    )}
  >
    <ScrollArea.Viewport aria-label="스크롤 가능한 콘텐츠 미리보기">
      <ScrollArea.Content>
        <p
          className={cx(
            styles.Paragraph,
            css({
              width: '[50vw]',
            } as SystemStyleObject),
          )}
        >
          {'오른쪽으로 스크롤해 화면 너비를 넘어 이어지는 내용을 읽어 보세요. 가로 스크롤바를 끌면 원하는 위치로 이동할 수 있습니다. '.repeat(5)}
        </p>
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="horizontal">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
);
