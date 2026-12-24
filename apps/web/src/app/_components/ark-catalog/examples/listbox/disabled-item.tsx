'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Listbox, createListCollection } from '@repo/ui/listbox';
import { CheckIcon } from '@repo/ui/icons';
export const DisabledItem = () => {
  const collection = createListCollection({
    items: [
      { label: '무료', value: 'free' },
      { label: '프로', value: 'pro' },
      { label: '기업', value: 'enterprise', disabled: true },
      { label: '맞춤', value: 'custom' },
    ],
  });
  return (
    <Listbox.Root collection={collection}>
      <Listbox.Label>요금제 선택</Listbox.Label>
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
