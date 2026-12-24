'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Menu } from '@repo/ui/menu';
import { CheckIcon, ChevronDownIcon } from '@repo/ui/icons';
import { useState } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const CheckboxItems = () => {
  const [showToolbar, setShowToolbar] = useState(true);
  const [showStatusBar, setShowStatusBar] = useState(false);
  return (
    <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
      <Menu.Trigger>
        보기
        <Menu.Indicator>
          <ChevronDownIcon />
        </Menu.Indicator>
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.CheckboxItem
            checked={showToolbar}
            onCheckedChange={setShowToolbar}
            value="toolbar"
          >
            <Menu.ItemIndicator>
              <CheckIcon />
            </Menu.ItemIndicator>
            <Menu.ItemText>도구 모음 표시</Menu.ItemText>
          </Menu.CheckboxItem>
          <Menu.CheckboxItem
            checked={showStatusBar}
            onCheckedChange={setShowStatusBar}
            value="status-bar"
          >
            <Menu.ItemIndicator>
              <CheckIcon />
            </Menu.ItemIndicator>
            <Menu.ItemText>상태 표시줄 표시</Menu.ItemText>
          </Menu.CheckboxItem>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
};
