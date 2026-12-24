'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import button from '../../styles/button';
export const SameWidth = () => {
  return (
    <Popover.Root positioning={{ sameWidth: true }}>
      <Popover.Trigger
        className={cx(
          button.Root,
          css({
            minWidth: '[200px]',
          } as SystemStyleObject),
        )}
      >
        눌러 보세요
      </Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content>
            <Popover.CloseTrigger aria-label="닫기">
              <XIcon />
            </Popover.CloseTrigger>
            <Popover.Title>너비 맞추기</Popover.Title>
            <Popover.Description>
              버튼과 같은 너비로 표시됩니다.
            </Popover.Description>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};
