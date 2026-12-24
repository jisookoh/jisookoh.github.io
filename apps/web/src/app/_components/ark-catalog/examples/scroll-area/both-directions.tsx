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
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
          ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
          sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id
          est laborum.
        </p>
        <p
          className={cx(
            styles.Paragraph,
            css({
              width: '[50vw]',
            } as SystemStyleObject),
          )}
        >
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
          laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
          architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
          aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione
          voluptatem sequi nesciunt.
        </p>
        <p
          className={cx(
            styles.Paragraph,
            css({
              width: '[50vw]',
            } as SystemStyleObject),
          )}
        >
          At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium
          voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati
          cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id
          est laborum et dolorum fuga.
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
