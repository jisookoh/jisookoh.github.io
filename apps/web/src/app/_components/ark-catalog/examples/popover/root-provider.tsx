'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Popover, usePopover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
export const RootProvider = () => {
  const popover = usePopover({
    positioning: {
      placement: 'bottom-start',
    },
  });
  return (
    <div className="stack">
      <div>팝오버 상태 {popover.open ? 'open' : 'closed'}</div>
      <Popover.RootProvider value={popover}>
        <Popover.Trigger>팝오버 열기·닫기</Popover.Trigger>
        <Portal>
          <Popover.Positioner>
            <Popover.Content>
              <Popover.Title>외부에서 제어</Popover.Title>
              <Popover.Description>
                usePopover로 표시 상태를 제어합니다.
              </Popover.Description>
            </Popover.Content>
          </Popover.Positioner>
        </Portal>
      </Popover.RootProvider>
    </div>
  );
};
