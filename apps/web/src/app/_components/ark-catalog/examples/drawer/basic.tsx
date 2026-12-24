'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { css } from '@repo/styled-system/css';
import { Button } from '@repo/ui/button';
import { Drawer } from '@repo/ui/drawer';
import { XIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  swipeDirection = 'down',
  closeOnInteractOutside = true,
  label = '드로어 열기',
}: ExampleOptions = {}) {
  const isBottom = swipeDirection === 'down';
  return (
    <Drawer.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      swipeDirection={swipeDirection}
      closeOnInteractOutside={closeOnInteractOutside}
      {...(isBottom ? { snapPoints: [0.25, 0.5, 0.9], defaultSnapPoint: 0.5 } : {})}
    >
      <Drawer.Trigger asChild>
        <Button size={size}>{label}</Button>
      </Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content className={isBottom ? css({ height: '[90dvh]' }) : undefined}>
            {isBottom && (
              <Drawer.Grabber>
                <Drawer.GrabberIndicator />
              </Drawer.Grabber>
            )}
            <Drawer.Title>드로어 제목</Drawer.Title>
            <p>
              {isBottom
                ? '드로어 안에 표시되는 내용입니다. 상단 손잡이를 드래그해 높이를 조절할 수 있습니다.'
                : '드로어 안에 표시되는 내용입니다.'}
            </p>
            <Drawer.CloseTrigger aria-label="닫기">
              <XIcon />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
}
