'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Menu } from '@repo/ui/menu';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const Context = () => (
  <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
    <Menu.ContextTrigger>여기를 우클릭하세요</Menu.ContextTrigger>
    <Menu.Positioner>
      <Menu.Content>
        <Menu.Item value="cut">
          잘라내기
        </Menu.Item>
        <Menu.Item value="copy">
          복사
        </Menu.Item>
        <Menu.Item value="paste">
          붙여넣기
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item value="delete">
          삭제
        </Menu.Item>
      </Menu.Content>
    </Menu.Positioner>
  </Menu.Root>
);
