'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Listbox, createListCollection } from '@repo/ui/listbox';
import { CheckIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

const collection = createListCollection({
  items: [
    { label: '미국', value: 'us' },
    { label: '영국', value: 'uk' },
    { label: '캐나다', value: 'ca' },
    { label: '호주', value: 'au' },
    { label: '독일', value: 'de' },
    { label: '프랑스', value: 'fr' },
    { label: '일본', value: 'jp' },
  ],
});

export function Basic({
  size = 'md',
  variant = 'outline',
  multiple = false,
  disabled = false,
}: ExampleOptions = {}) {
  return (
    <Listbox.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      collection={collection}
      selectionMode={multiple ? 'multiple' : 'single'}
      disabled={disabled}
    >
      <Listbox.Label>국가 선택</Listbox.Label>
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
}
