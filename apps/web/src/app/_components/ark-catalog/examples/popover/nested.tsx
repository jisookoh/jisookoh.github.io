'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
export const Nested = () => {
  return (
    <Popover.Root>
      <Popover.Trigger>눌러 보세요</Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content>
            <Popover.Title>설정</Popover.Title>
            <Popover.Description>
              환경과 계정 설정을 관리합니다.
            </Popover.Description>
            <Popover.Root lazyMount unmountOnExit positioning={{ placement: 'right' }}>
              <Popover.Trigger>고급</Popover.Trigger>
              <Portal>
                <Popover.Positioner>
                  <Popover.Content>
                    <Popover.Title>고급 설정</Popover.Title>
                    <Popover.Description>
                      세부 환경을 조정하세요.
                    </Popover.Description>
                  </Popover.Content>
                </Popover.Positioner>
              </Portal>
            </Popover.Root>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};
