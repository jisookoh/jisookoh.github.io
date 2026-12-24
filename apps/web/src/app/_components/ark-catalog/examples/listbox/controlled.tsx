'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Listbox, createListCollection } from '@repo/ui/listbox';
import { CheckIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const Controlled = () => {
  const collection = createListCollection({
    items: [
      { label: '작게', value: 'sm' },
      { label: '보통', value: 'md' },
      { label: '크게', value: 'lg' },
      { label: '아주 크게', value: 'xl' },
    ],
  });
  const [value, setValue] = useState(['md']);
  return (
    <Listbox.Root
      collection={collection}
      value={value}
      onValueChange={(e) => setValue(e.value)}
    >
      <Listbox.Label>크기 선택</Listbox.Label>
      <Listbox.Content>
        {collection.items.map((item) => (
          <Listbox.Item key={item.value} item={item}>
            <Listbox.ItemText>{item.label}</Listbox.ItemText>
            <Listbox.ItemIndicator>
              <CheckIcon />
            </Listbox.ItemIndicator>
          </Listbox.Item>
        ))}
      </Listbox.Content>
    </Listbox.Root>
  );
};
