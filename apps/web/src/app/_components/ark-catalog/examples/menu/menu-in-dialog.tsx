'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Menu } from '@repo/ui/menu';
import { Portal } from '@ark-ui/react/portal';
import { ChevronDownIcon, XIcon } from '@repo/ui/icons';
import dialog from '../../styles/dialog';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const MenuInDialog = () => (
  <Dialog.Root>
    <Dialog.Trigger>대화상자 열기</Dialog.Trigger>
    <Portal>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>설정</Dialog.Title>
          <Dialog.Description>
            아래에서 환경을 설정하세요.
          </Dialog.Description>
          <Dialog.CloseTrigger aria-label="닫기">
            <XIcon />
          </Dialog.CloseTrigger>
          <div className={dialog.Body}>
            <Menu.Root
              onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}
              lazyMount
              unmountOnExit
            >
              <Menu.Trigger>
                테마 선택
                <Menu.Indicator>
                  <ChevronDownIcon />
                </Menu.Indicator>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content>
                    <Menu.Arrow>
                      <Menu.ArrowTip />
                    </Menu.Arrow>
                    <Menu.Item value="light">
                      라이트
                    </Menu.Item>
                    <Menu.Item value="dark">
                      다크
                    </Menu.Item>
                    <Menu.Item value="system">
                      시스템
                    </Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          </div>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
