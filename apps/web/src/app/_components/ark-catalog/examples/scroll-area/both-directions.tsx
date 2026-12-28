'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { ScrollArea } from '@repo/ui/scroll-area';
import styles from '../../styles/scroll-area';
export const BothDirections = () => (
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
        <p
          className={cx(
            styles.Paragraph,
            css({
              width: '[50vw]',
            } as SystemStyleObject),
          )}
        >
          {'가로와 세로 방향으로 모두 스크롤할 수 있습니다. 창의 너비를 줄이면 보이지 않던 내용이 어느 방향에 있는지 스크롤바로 확인할 수 있습니다. '.repeat(5)}
        </p>
        <p
          className={cx(
            styles.Paragraph,
            css({
              width: '[50vw]',
            } as SystemStyleObject),
          )}
        >
          {'가로 스크롤바를 오른쪽으로 끌어 문장 끝까지 읽어 보세요. 세로 스크롤바를 아래로 끌면 다음 문단으로 이동합니다. '.repeat(5)}
        </p>
        <p
          className={cx(
            styles.Paragraph,
            css({
              width: '[50vw]',
            } as SystemStyleObject),
          )}
        >
          {'스크롤바의 손잡이는 현재 화면에 보이는 범위를 나타냅니다. 내용의 길이와 창의 크기에 따라 손잡이 크기도 달라집니다. '.repeat(5)}
        </p>
      </ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar orientation="vertical">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Scrollbar orientation="horizontal">
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
    <ScrollArea.Corner />
  </ScrollArea.Root>
);
