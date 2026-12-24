'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Menu } from '@repo/ui/menu';
import { CheckIcon, ChevronDownIcon } from '@repo/ui/icons';
import { useState } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const RadioItems = () => {
  const [sortBy, setSortBy] = useState('date');
  return (
    <Menu.Root onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}>
      <Menu.Trigger>
        정렬
        <Menu.Indicator>
          <ChevronDownIcon />
        </Menu.Indicator>
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.RadioItemGroup
            value={sortBy}
            onValueChange={(e) => setSortBy(e.value)}
          >
            <Menu.ItemGroupLabel>정렬 기준</Menu.ItemGroupLabel>
            <Menu.RadioItem value="name">
              <Menu.ItemIndicator>
                <CheckIcon />
              </Menu.ItemIndicator>
              <Menu.ItemText>이름</Menu.ItemText>
            </Menu.RadioItem>
            <Menu.RadioItem value="date">
              <Menu.ItemIndicator>
                <CheckIcon />
              </Menu.ItemIndicator>
              <Menu.ItemText>수정일</Menu.ItemText>
            </Menu.RadioItem>
            <Menu.RadioItem value="size">
              <Menu.ItemIndicator>
                <CheckIcon />
              </Menu.ItemIndicator>
              <Menu.ItemText>크기</Menu.ItemText>
            </Menu.RadioItem>
            <Menu.RadioItem value="type">
              <Menu.ItemIndicator>
                <CheckIcon />
              </Menu.ItemIndicator>
              <Menu.ItemText>유형</Menu.ItemText>
            </Menu.RadioItem>
          </Menu.RadioItemGroup>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
};
