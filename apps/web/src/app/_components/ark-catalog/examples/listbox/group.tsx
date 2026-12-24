'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Listbox, createListCollection } from '@repo/ui/listbox';
import { CheckIcon } from '@repo/ui/icons';
export const Group = () => {
  const collection = createListCollection({
    items: [
      { label: '뉴욕', value: 'nyc', region: 'North America' },
      { label: '로스앤젤레스', value: 'lax', region: 'North America' },
      { label: '토론토', value: 'yyz', region: 'North America' },
      { label: '런던', value: 'lhr', region: 'Europe' },
      { label: '파리', value: 'cdg', region: 'Europe' },
      { label: '베를린', value: 'ber', region: 'Europe' },
      { label: '도쿄', value: 'nrt', region: 'Asia Pacific' },
      { label: '싱가포르', value: 'sin', region: 'Asia Pacific' },
      { label: '시드니', value: 'syd', region: 'Asia Pacific' },
    ],
    groupBy: (item) => item.region,
  });
  return (
    <Listbox.Root collection={collection}>
      <Listbox.Label>지역 선택</Listbox.Label>
      <Listbox.Content>
        {collection.group().map(([region, items]) => (
          <Listbox.ItemGroup key={region}>
            <Listbox.ItemGroupLabel>
              {region}
            </Listbox.ItemGroupLabel>
            {items.map((item) => (
              <Listbox.Item key={item.value} item={item}>
                <Listbox.ItemText>{item.label}</Listbox.ItemText>
                <Listbox.ItemIndicator>
                  <CheckIcon />
                </Listbox.ItemIndicator>
              </Listbox.Item>
            ))}
          </Listbox.ItemGroup>
        ))}
      </Listbox.Content>
    </Listbox.Root>
  );
};
