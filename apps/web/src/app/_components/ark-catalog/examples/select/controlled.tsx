'use client';
import type { SelectValueChangeDetails } from '@repo/ui/select';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Select, createListCollection } from '@repo/ui/select';
import { ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import { useState } from 'react';
import styles from '../../styles/select';
interface Item {
  label: string;
  value: string;
  disabled?: boolean | undefined;
}
export const Controlled = () => {
  const [value, setValue] = useState<string[]>([]);
  const collection = createListCollection<Item>({
    items: [
      { label: 'React', value: 'react' },
      { label: 'Solid', value: 'solid' },
      { label: 'Vue', value: 'vue' },
      { label: 'Svelte', value: 'svelte', disabled: true },
    ],
  });
  const handleValueChange = (details: SelectValueChangeDetails<Item>) => {
    setValue(details.value);
  };
  return (
    <Select.Root
      collection={collection}
      value={value}
      onValueChange={handleValueChange}
    >
      <Select.Label>프레임워크</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="프레임워크 선택" />
        </Select.Trigger>
        <div className={styles.Indicators}>
          <Select.ClearTrigger>
            <XIcon />
          </Select.ClearTrigger>
          <Select.Indicator>
            <ChevronsUpDownIcon />
          </Select.Indicator>
        </div>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            <Select.ItemGroup>
              <Select.ItemGroupLabel>
                프레임워크
              </Select.ItemGroupLabel>
              {collection.items.map((item) => (
                <Select.Item key={item.value} item={item}>
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator>✓</Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.ItemGroup>
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  );
};
