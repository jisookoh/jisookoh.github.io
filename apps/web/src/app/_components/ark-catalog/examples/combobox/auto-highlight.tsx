'use client';
import type { ComboboxInputValueChangeDetails } from '@repo/ui/combobox';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Combobox, useListCollection } from '@repo/ui/combobox';
import { useFilter } from '@ark-ui/react/locale';
import { Portal } from '@ark-ui/react/portal';
import { CheckIcon, ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import styles from '../../styles/combobox';
export const AutoHighlight = () => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter } = useListCollection({
    initialItems: [
      { label: '개발', value: 'engineering' },
      { label: '마케팅', value: 'marketing' },
      { label: '영업', value: 'sales' },
      { label: '재무', value: 'finance' },
      { label: '인사', value: 'hr' },
      { label: '운영', value: 'operations' },
      { label: '제품', value: 'product' },
      { label: '고객 지원', value: 'customer-success' },
      { label: '법무', value: 'legal' },
      { label: '정보 기술', value: 'information-technology' },
      { label: '디자인', value: 'design' },
    ],
    filter: contains,
  });
  const handleInputChange = (details: ComboboxInputValueChangeDetails) => {
    filter(details.inputValue);
  };
  return (
    <Combobox.Root
      collection={collection}
      onInputValueChange={handleInputChange}
      inputBehavior="autohighlight"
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
      <Portal>
        <Combobox.Positioner>
          <Combobox.Content>
            <Combobox.Empty>검색 결과가 없습니다.</Combobox.Empty>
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
