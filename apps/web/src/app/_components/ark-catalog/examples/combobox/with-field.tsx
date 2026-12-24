'use client';
import type { ComboboxInputValueChangeDetails } from '@repo/ui/combobox';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Combobox, useListCollection } from '@repo/ui/combobox';
import { Field } from '@repo/ui/field';
import { useFilter } from '@ark-ui/react/locale';
import { CheckIcon, ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import styles from '../../styles/combobox';
export const WithField = () => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter } = useListCollection({
    initialItems,
    filter: contains,
  });
  const handleInputChange = (details: ComboboxInputValueChangeDetails) => {
    filter(details.inputValue);
  };
  return (
    <Field.Root>
      <Combobox.Root
        collection={collection}
        onInputValueChange={handleInputChange}
      >
        <Combobox.Label>부서</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="예시: 개발" />
          <div className={styles.Indicators}>
            <Combobox.ClearTrigger>
              <XIcon />
            </Combobox.ClearTrigger>
            <Combobox.Trigger>
              <ChevronsUpDownIcon />
            </Combobox.Trigger>
          </div>
        </Combobox.Control>
        <Combobox.Positioner>
          <Combobox.Content>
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
      </Combobox.Root>
      <Field.HelperText>주 소속 부서를 선택하세요.</Field.HelperText>
      <Field.ErrorText>부서를 선택해 주세요.</Field.ErrorText>
    </Field.Root>
  );
};
const initialItems = [
  { label: '개발', value: 'engineering' },
  { label: '디자인', value: 'design' },
  { label: '마케팅', value: 'marketing' },
  { label: '영업', value: 'sales' },
  { label: '인사', value: 'hr' },
  { label: '재무', value: 'finance' },
];
