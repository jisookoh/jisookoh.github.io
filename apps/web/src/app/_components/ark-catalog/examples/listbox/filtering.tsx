'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { useListCollection } from '@ark-ui/react/collection';
import { Listbox } from '@repo/ui/listbox';
import { CheckIcon } from '@repo/ui/icons';
export const Filtering = () => {
  const { collection, filter } = useListCollection({
    initialItems: [
      { label: 'React', value: 'react' },
      { label: 'Vue', value: 'vue' },
      { label: 'Angular', value: 'angular' },
      { label: 'Svelte', value: 'svelte' },
      { label: 'Solid', value: 'solid' },
      { label: 'Next.js', value: 'nextjs' },
      { label: 'Nuxt.js', value: 'nuxtjs' },
      { label: 'Remix', value: 'remix' },
      { label: 'Gatsby', value: 'gatsby' },
      { label: 'Preact', value: 'preact' },
    ],
    filter: (itemText, filterText) => itemText.toLowerCase().includes(filterText.toLowerCase()),
  });
  return (
    <Listbox.Root collection={collection}>
      <Listbox.Label>프레임워크 선택</Listbox.Label>
      <Listbox.Input
        placeholder="프레임워크 검색…"
        onChange={(e) => filter(e.target.value)}
      />
      <Listbox.Content>
        {collection.items.map((item) => (
          <Listbox.Item key={item.value} item={item}>
            <Listbox.ItemText>{item.label}</Listbox.ItemText>
            <Listbox.ItemIndicator>
              <CheckIcon />
            </Listbox.ItemIndicator>
          </Listbox.Item>
        ))}
        <Listbox.Empty>일치하는 프레임워크가 없습니다.</Listbox.Empty>
      </Listbox.Content>
    </Listbox.Root>
  );
};
