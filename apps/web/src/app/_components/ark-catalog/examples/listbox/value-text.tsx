'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Listbox, createListCollection } from '@repo/ui/listbox';
import { CheckIcon } from '@repo/ui/icons';
export const ValueText = () => {
  const collection = createListCollection({
    items: [
      { label: '빨강', value: 'red' },
      { label: '파랑', value: 'blue' },
      { label: '초록', value: 'green' },
      { label: '노랑', value: 'yellow' },
      { label: '보라', value: 'purple' },
    ],
  });
  return (
    <Listbox.Root
      collection={collection}
      selectionMode="multiple"
      defaultValue={['red', 'blue']}
    >
      <Listbox.Label>
        색상: <Listbox.ValueText />
      </Listbox.Label>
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
