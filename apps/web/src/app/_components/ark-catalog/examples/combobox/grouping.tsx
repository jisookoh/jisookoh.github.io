'use client';
import type { ComboboxInputValueChangeDetails } from '@repo/ui/combobox';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Combobox, useListCollection } from '@repo/ui/combobox';
import { useFilter } from '@ark-ui/react/locale';
import { Portal } from '@ark-ui/react/portal';
import { CheckIcon, ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import styles from '../../styles/combobox';
export const Grouping = () => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter } = useListCollection({
    initialItems,
    filter: contains,
    groupBy: (item) => item.continent,
  });
  const handleInputChange = (details: ComboboxInputValueChangeDetails) => {
    filter(details.inputValue);
  };
  return (
    <Combobox.Root
      collection={collection}
      onInputValueChange={handleInputChange}
    >
      <Combobox.Label>국가</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input placeholder="예시: 캐나다" />
        <div className={styles.Indicators}>
          <Combobox.ClearTrigger>
            <XIcon />
          </Combobox.ClearTrigger>
          <Combobox.Trigger>
            <ChevronsUpDownIcon />
          </Combobox.Trigger>
        </div>
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner>
          <Combobox.Content>
            {collection.group().map(([continent, group]) => (
              <Combobox.ItemGroup key={continent}>
                <Combobox.ItemGroupLabel>
                  {continent}
                </Combobox.ItemGroupLabel>
                {group.map((item) => (
                  <Combobox.Item key={item.value} item={item}>
                    <Combobox.ItemText>{item.label}</Combobox.ItemText>
                    <Combobox.ItemIndicator>
                      <CheckIcon />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                ))}
              </Combobox.ItemGroup>
            ))}
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  );
};
const initialItems = [
  { label: '캐나다', value: 'ca', continent: 'North America' },
  { label: '미국', value: 'us', continent: 'North America' },
  { label: '멕시코', value: 'mx', continent: 'North America' },
  { label: '영국', value: 'uk', continent: 'Europe' },
  { label: '독일', value: 'de', continent: 'Europe' },
  { label: '프랑스', value: 'fr', continent: 'Europe' },
  { label: '일본', value: 'jp', continent: 'Asia' },
  { label: '대한민국', value: 'kr', continent: 'Asia' },
  { label: '중국', value: 'cn', continent: 'Asia' },
];
