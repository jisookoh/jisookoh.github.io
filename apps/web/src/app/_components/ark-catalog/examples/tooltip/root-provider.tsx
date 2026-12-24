'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Tooltip, useTooltip } from '@repo/ui/tooltip';
import { Portal } from '@ark-ui/react/portal';
export const RootProvider = () => {
  const tooltip = useTooltip();
  return (
    <>
      <output>열림: {String(tooltip.open)}</output>
      <Tooltip.RootProvider value={tooltip}>
        <Tooltip.Trigger>마우스를 올려 보세요</Tooltip.Trigger>
        <Portal>
          <Tooltip.Positioner>
            <Tooltip.Content>툴팁입니다.</Tooltip.Content>
          </Tooltip.Positioner>
        </Portal>
      </Tooltip.RootProvider>
    </>
  );
};
