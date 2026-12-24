'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Button } from '@repo/ui/button';
import { Menu } from '@repo/ui/menu';
import { ChevronDownIcon } from '@repo/ui/icons';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  closeOnSelect = true,
}: ExampleOptions = {}) {
  return (
    <Menu.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      closeOnSelect={closeOnSelect}
      onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}
    >
      <Menu.Trigger asChild>
        <Button size={size} visual="outline">
          파일
          <Menu.Indicator>
            <ChevronDownIcon />
          </Menu.Indicator>
        </Button>
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.Arrow>
            <Menu.ArrowTip />
          </Menu.Arrow>
          <Menu.Item value="new-file">새 파일</Menu.Item>
          <Menu.Item value="open">열기…</Menu.Item>
          <Menu.Item value="save">저장</Menu.Item>
          <Menu.Item value="save-as">다른 이름으로 저장…</Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
}
