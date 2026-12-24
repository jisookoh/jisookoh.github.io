'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Listbox, createListCollection } from '@repo/ui/listbox';
import { CheckIcon } from '@repo/ui/icons';
export const Multiple = () => {
  const collection = createListCollection({
    items: [
      { label: '월요일', value: 'mon' },
      { label: '화요일', value: 'tue' },
      { label: '수요일', value: 'wed' },
      { label: '목요일', value: 'thu' },
      { label: '금요일', value: 'fri' },
      { label: '토요일', value: 'sat' },
      { label: '일요일', value: 'sun' },
    ],
  });
  return (
    <Listbox.Root collection={collection} selectionMode="multiple">
      <Listbox.Label>요일 선택</Listbox.Label>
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
