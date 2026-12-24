'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Menu } from '@repo/ui/menu';
import { ChevronDownIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const Controlled = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="stack">
      <button type="button" className={button.Root} onClick={() => setOpen(!open)}>
        전환
      </button>
      <Menu.Root
        onSelect={({ value }) => showInteractionResult('Menu', `Selected ${value}.`)}
        open={open}
        onOpenChange={(e) => setOpen(e.open)}
      >
        <Menu.Trigger>
          작업
          <Menu.Indicator>
            <ChevronDownIcon />
          </Menu.Indicator>
        </Menu.Trigger>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="edit">
              편집
            </Menu.Item>
            <Menu.Item value="duplicate">
              복제
            </Menu.Item>
            <Menu.Item value="archive">
              보관
            </Menu.Item>
            <Menu.Item value="delete">
              삭제
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </div>
  );
};
