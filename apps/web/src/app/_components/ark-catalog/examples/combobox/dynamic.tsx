'use client';
import type { ComboboxInputValueChangeDetails } from '@repo/ui/combobox';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Combobox, useListCollection } from '@repo/ui/combobox';
import { Portal } from '@ark-ui/react/portal';
import { CheckIcon, ChevronsUpDownIcon } from '@repo/ui/icons';
import styles from '../../styles/combobox';
const suggestList = ['gmail.com', 'yahoo.com', 'ark-ui.com'];
export const Dynamic = () => {
  const { collection, set } = useListCollection<string>({
    initialItems: [],
  });
  const handleInputChange = (details: ComboboxInputValueChangeDetails) => {
    if (details.reason === 'input-change') {
      const items = suggestList.map((item) => `${details.inputValue}@${item}`);
      set(items);
    }
  };
  return (
    <Combobox.Root
      collection={collection}
      onInputValueChange={handleInputChange}
    >
      <Combobox.Label>이메일</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input placeholder="예시: john" />
        <div className={styles.Indicators}>
          <Combobox.Trigger>
            <ChevronsUpDownIcon />
          </Combobox.Trigger>
        </div>
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner>
          <Combobox.Content>
            {collection.items.map((item) => (
              <Combobox.Item key={item} item={item}>
                <Combobox.ItemText>{item}</Combobox.ItemText>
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
