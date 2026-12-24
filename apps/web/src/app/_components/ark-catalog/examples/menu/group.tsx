'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Menu } from '@repo/ui/menu';
import { ChevronDownIcon } from '@repo/ui/icons';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const Group = () => (
  <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
    <Menu.Trigger>
      편집
      <Menu.Indicator>
        <ChevronDownIcon />
      </Menu.Indicator>
    </Menu.Trigger>
    <Menu.Positioner>
      <Menu.Content>
        <Menu.ItemGroup>
          <Menu.ItemGroupLabel>클립보드</Menu.ItemGroupLabel>
          <Menu.Item value="cut">
            잘라내기
          </Menu.Item>
          <Menu.Item value="copy">
            복사
          </Menu.Item>
          <Menu.Item value="paste">
            붙여넣기
          </Menu.Item>
        </Menu.ItemGroup>
        <Menu.ItemGroup>
          <Menu.ItemGroupLabel>선택 항목</Menu.ItemGroupLabel>
          <Menu.Item value="select-all">
            전체 선택
          </Menu.Item>
          <Menu.Item value="deselect">
            선택 해제
          </Menu.Item>
        </Menu.ItemGroup>
      </Menu.Content>
    </Menu.Positioner>
  </Menu.Root>
);
