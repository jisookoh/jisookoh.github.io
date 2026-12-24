'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Tooltip } from '@repo/ui/tooltip';
export const Context = () => (
  <Tooltip.Root>
    <Tooltip.Trigger>마우스를 올려 보세요</Tooltip.Trigger>
    <Portal>
      <Tooltip.Positioner>
        <Tooltip.Context>
          {(tooltip) => (
            <Tooltip.Content>
              툴팁 열림: {tooltip.open.toString()}
            </Tooltip.Content>
          )}
        </Tooltip.Context>
      </Tooltip.Positioner>
    </Portal>
  </Tooltip.Root>
);
