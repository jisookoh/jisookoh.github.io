'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Dialog } from '@repo/ui/dialog';
import { Menu } from '@repo/ui/menu';
import { Portal } from '@ark-ui/react/portal';
import { ChevronDownIcon, XIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
import dialog from '../../styles/dialog';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const MenuItemDialog = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  return (
    <>
      <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
        <Menu.Trigger>
          작업
          <Menu.Indicator>
            <ChevronDownIcon />
          </Menu.Indicator>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content>
              <Menu.Item value="edit">
                편집
              </Menu.Item>
              <Menu.Item value="duplicate">
                복제
              </Menu.Item>
              <Menu.Separator />
              <Menu.Item value="delete" onClick={() => setDialogOpen(true)}>
                삭제…
              </Menu.Item>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>

      <Dialog.Root open={dialogOpen} onOpenChange={(e) => setDialogOpen(e.open)} role="alertdialog">
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Title>삭제 확인</Dialog.Title>
              <Dialog.Description>
                이 항목을 삭제할까요? 삭제한 뒤에는 복구할 수 없습니다.
              </Dialog.Description>
              <Dialog.CloseTrigger aria-label="닫기">
                <XIcon />
              </Dialog.CloseTrigger>
              <div className={dialog.Actions}>
                <button className={button.Root} onClick={() => setDialogOpen(false)}>
                  취소
                </button>
                <button
                  className={button.Root}
                  data-variant="solid"
                  onClick={() => setDialogOpen(false)}
                >
                  삭제
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </>
  );
};
