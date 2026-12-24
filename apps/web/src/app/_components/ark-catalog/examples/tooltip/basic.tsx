'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Button } from '@repo/ui/button';
import { Tooltip } from '@repo/ui/tooltip';
import { Portal } from '@ark-ui/react/portal';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'solid',
  placement = 'top',
  label = '마우스를 올려보세요',
}: ExampleOptions = {}) {
  return (
    <Tooltip.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'solid'}
      positioning={{ placement }}
    >
      <Tooltip.Trigger asChild>
        <Button size={size} visual="outline">
          {label}
        </Button>
      </Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner>
          <Tooltip.Content>툴팁입니다.</Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  );
}
