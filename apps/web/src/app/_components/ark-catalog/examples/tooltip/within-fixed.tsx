'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Portal } from '@ark-ui/react/portal';
import { Tooltip } from '@repo/ui/tooltip';
export const WithinFixed = () => (
  <div
    className={css({ position: '[relative]', transform: '[translateZ(0)]', minHeight: '[12rem]' })}
  >
    <div
      className={css({
        position: '[fixed]',
        top: '[40px]',
        left: '[40px]',
        padding: '[1rem]',
        background: 'var(--demo-bg-subtle)',
        border: '[1px solid var(--demo-border)]',
        borderRadius: '[0.5rem]',
      } as SystemStyleObject)}
    >
      <Tooltip.Root positioning={{ strategy: 'fixed' }}>
        <Tooltip.Trigger>마우스를 올려 보세요</Tooltip.Trigger>
        <Portal>
          <Tooltip.Positioner>
            <Tooltip.Content>툴팁입니다.</Tooltip.Content>
          </Tooltip.Positioner>
        </Portal>
      </Tooltip.Root>
    </div>
  </div>
);
