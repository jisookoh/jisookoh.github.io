'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Tooltip } from '@repo/ui/tooltip';
import { Portal } from '@ark-ui/react/portal';
export const Arrow = () => (
  <Tooltip.Root>
    <Tooltip.Trigger>마우스를 올려 보세요</Tooltip.Trigger>
    <Portal>
      <Tooltip.Positioner>
        <Tooltip.Content>
          <Tooltip.Arrow>
            <Tooltip.ArrowTip />
          </Tooltip.Arrow>
          툴팁입니다.
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Portal>
  </Tooltip.Root>
);
