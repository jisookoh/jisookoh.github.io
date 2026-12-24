'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Button } from '@repo/ui/button';
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  closeOnInteractOutside = true,
  label = '팝오버 열기',
}: ExampleOptions = {}) {
  return (
    <Popover.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      closeOnInteractOutside={closeOnInteractOutside}
    >
      <Popover.Trigger asChild>
        <Button size={size}>{label}</Button>
      </Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content>
            <Popover.Title>선호하는 프레임워크</Popover.Title>
            <Popover.Description>자주 쓰는 프레임워크를 관리하세요.</Popover.Description>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
}
