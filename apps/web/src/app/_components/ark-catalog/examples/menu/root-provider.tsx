'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Menu, useMenu } from '@repo/ui/menu';
import { ChevronDownIcon } from '@repo/ui/icons';
import button from '../../styles/button';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const RootProvider = () => {
  const menu = useMenu({
    onSelect: ({ value }) => showInteractionResult('Menu', `Selected ${value}.`),
  });
  return (
    <div className="stack">
      <button
        className={button.Root}
        onClick={() => {
          menu.api.setOpen(true);
          menu.api.setHighlightedValue('copy');
        }}
      >
        복사 강조
      </button>
      <Menu.RootProvider value={menu}>
        <Menu.Trigger>
          편집
          <Menu.Indicator>
            <ChevronDownIcon />
          </Menu.Indicator>
        </Menu.Trigger>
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
            <Menu.Item value="delete">
              삭제
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.RootProvider>
    </div>
  );
};
