'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Popover } from '@repo/ui/popover';
import { Portal } from '@ark-ui/react/portal';
import { useState } from 'react';
import button from '../../styles/button';
interface Item {
  id: string;
  label: string;
  detail: string;
}
const items: Item[] = [
  { id: 'share', label: '공유', detail: 'Share this item with others via link or email.' },
  { id: 'export', label: '내보내기', detail: 'Export this item as PDF, CSV, or JSON.' },
  { id: 'archive', label: '보관', detail: 'Move this item to the archive for later reference.' },
];
export const MultipleTriggers = () => {
  const [activeItem, setActiveItem] = useState<Item | null>(null);
  return (
    <Popover.Root
      onTriggerValueChange={(e) => {
        setActiveItem(items.find((i) => i.id === e.value) ?? null);
      }}
    >
      <div className={button.Group}>
        {items.map((item) => (
          <Popover.Trigger key={item.id} value={item.id}>
            {item.label}
          </Popover.Trigger>
        ))}
      </div>
      <Portal>
        <Popover.Positioner>
          <Popover.Content>
            <Popover.Title>
              {activeItem?.label ?? 'Select an action'}
            </Popover.Title>
            <Popover.Description>
              {activeItem?.detail ?? 'Click a button above'}
            </Popover.Description>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};
