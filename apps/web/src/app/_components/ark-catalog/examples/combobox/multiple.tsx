'use client';
import type { ComboboxValueChangeDetails } from '@repo/ui/combobox';
import type { ComboboxInputValueChangeDetails } from '@repo/ui/combobox';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Combobox, useListCollection } from '@repo/ui/combobox';
import { useFilter } from '@ark-ui/react/locale';
import { Portal } from '@ark-ui/react/portal';
import { CheckIcon, ChevronsUpDownIcon } from '@repo/ui/icons';
import styles from '../../styles/combobox';
interface Skill {
  label: string;
  value: string;
}
export const Multiple = () => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter, remove } = useListCollection<Skill>({
    initialItems: [
      { label: 'JavaScript', value: 'js' },
      { label: 'TypeScript', value: 'ts' },
      { label: 'Python', value: 'python' },
      { label: 'Go', value: 'go' },
      { label: 'Rust', value: 'rust' },
      { label: 'Java', value: 'java' },
    ],
    filter: contains,
  });
  const handleInputChange = (details: ComboboxInputValueChangeDetails) => {
    filter(details.inputValue);
  };
  const handleValueChange = (details: ComboboxValueChangeDetails) => {
    remove(...details.value);
  };
  return (
    <Combobox.Root
      collection={collection}
      onInputValueChange={handleInputChange}
      onValueChange={handleValueChange}
      multiple
    >
      <Combobox.Label>기술</Combobox.Label>
      <Combobox.Context<Skill>>
        {(combobox) => (
          <div className={styles.Tags}>
            {combobox.selectedItems.length === 0 && (
              <span className={styles.TagPlaceholder}>선택 항목 없음</span>
            )}
            {combobox.selectedItems.map((item) => (
              <span key={item.value} className={styles.Tag}>
                {item.label}
              </span>
            ))}
          </div>
        )}
      </Combobox.Context>
      <Combobox.Control>
        <Combobox.Input placeholder="예시: JavaScript" />
        <div className={styles.Indicators}>
          <Combobox.Trigger>
            <ChevronsUpDownIcon />
          </Combobox.Trigger>
        </div>
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner>
          <Combobox.Content>
            <Combobox.Empty>일치하는 기술이 없습니다.</Combobox.Empty>
            {collection.items.map((item) => (
              <Combobox.Item key={item.value} item={item}>
                <Combobox.ItemText>{item.label}</Combobox.ItemText>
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
