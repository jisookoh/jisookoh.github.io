'use client';
import type { SelectValueChangeDetails } from '@repo/ui/select';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Select, createListCollection } from '@repo/ui/select';
import { ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import { useState } from 'react';
const items = ['React', 'Solid', 'Vue', 'Svelte'];
const MAX_SELECTION = 2;
const hasReachedMax = (value: string[]) => value.length >= MAX_SELECTION;
export const MaxSelected = () => {
  const [value, setValue] = useState<string[]>([]);
  const collection = createListCollection({
    items: items.map((item) => ({
      label: item,
      value: item,
      disabled: hasReachedMax(value) && !value.includes(item),
    })),
  });
  const handleValueChange = (details: SelectValueChangeDetails) => {
    if (hasReachedMax(value) && details.value.length > value.length) return;
    setValue(details.value);
  };
  return (
    <Select.Root
      collection={collection}
      multiple
      value={value}
      onValueChange={handleValueChange}
    >
      <Select.Label>프레임워크</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="선택" />
          <Select.Indicator>
            <ChevronsUpDownIcon />
          </Select.Indicator>
        </Select.Trigger>
        <Select.ClearTrigger>
          <XIcon />
        </Select.ClearTrigger>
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
