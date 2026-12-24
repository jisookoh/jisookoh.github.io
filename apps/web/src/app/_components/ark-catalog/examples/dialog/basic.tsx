'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Button } from '@repo/ui/button';
import { Dialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { XIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  closeOnInteractOutside = true,
  label = '대화상자 열기',
}: ExampleOptions = {}) {
  return (
    <Dialog.Root size={size} closeOnInteractOutside={closeOnInteractOutside}>
      <Dialog.Trigger asChild>
        <Button size={size}>{label}</Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.CloseTrigger aria-label="닫기">
              <XIcon />
            </Dialog.CloseTrigger>
            <Dialog.Title>다시 만나 반가워요</Dialog.Title>
            <Dialog.Description>계속하려면 로그인하세요.</Dialog.Description>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
