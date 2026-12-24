'use client';
import type { ComboboxInputValueChangeDetails } from '@repo/ui/combobox';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Combobox, useListCollection } from '@repo/ui/combobox';
import { useFilter } from '@ark-ui/react/locale';
import { Portal } from '@ark-ui/react/portal';
import { CheckIcon, ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import styles from '../../styles/combobox';
export const CustomObject = () => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter } = useListCollection({
    initialItems: [
      { country: 'United States', code: 'US', flag: '🇺🇸' },
      { country: 'Canada', code: 'CA', flag: '🇨🇦' },
      { country: 'Australia', code: 'AU', flag: '🇦🇺' },
    ],
    itemToString: (item) => item.country,
    itemToValue: (item) => item.code,
    filter: contains,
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
            {collection.items.map((item) => (
              <Combobox.Item key={item.code} item={item}>
                <Combobox.ItemText>
                  {item.flag} {item.country}
                </Combobox.ItemText>
                <Combobox.ItemIndicator>
                  <CheckIcon />
                </Combobox.ItemIndicator>
              </Combobox.Item>
            ))}
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  );
};
