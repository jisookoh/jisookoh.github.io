'use client';
import type { ComboboxOpenChangeDetails } from '@repo/ui/combobox';
import type { ComboboxValueChangeDetails } from '@repo/ui/combobox';
import type { ComboboxInputValueChangeDetails } from '@repo/ui/combobox';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Combobox, useListCollection } from '@repo/ui/combobox';
import { useFilter } from '@ark-ui/react/locale';
import { Portal } from '@ark-ui/react/portal';
import { CheckIcon, ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import { useState } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import { flushSync } from 'react-dom';
import styles from '../../styles/combobox';
interface Item {
  label: string;
  value: string;
  __new__?: boolean;
}
const NEW_OPTION_VALUE = '[[new]]';
const createNewOption = (value: string): Item => ({ label: value, value: NEW_OPTION_VALUE });
const isNewOptionValue = (value: string) => value === NEW_OPTION_VALUE;
const replaceNewOptionValue = (values: string[], value: string) =>
  values.map((v) => (v === NEW_OPTION_VALUE ? value : v));
const getNewOptionData = (inputValue: string): Item => ({
  label: inputValue,
  value: inputValue,
  __new__: true,
});
export const Creatable = () => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter, upsert, update, remove } = useListCollection<Item>({
    initialItems: [
      { label: '버그', value: 'bug' },
      { label: '기능', value: 'feature' },
      { label: '개선', value: 'enhancement' },
      { label: '문서', value: 'docs' },
    ],
    filter: contains,
  });
  const isValidNewOption = (inputValue: string) => {
    const exactOptionMatch =
      collection.filter((item) => item.toLowerCase() === inputValue.toLowerCase()).size > 0;
    return !exactOptionMatch && inputValue.trim().length > 0;
  };
  const [selectedValue, setSelectedValue] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const handleInputChange = ({ inputValue, reason }: ComboboxInputValueChangeDetails) => {
    if (reason === 'input-change' || reason === 'item-select') {
      flushSync(() => {
        if (isValidNewOption(inputValue)) {
          upsert(NEW_OPTION_VALUE, createNewOption(inputValue));
        } else if (inputValue.trim().length === 0) {
          remove(NEW_OPTION_VALUE);
        }
      });
      filter(inputValue);
    }
    setInputValue(inputValue);
  };
  const handleOpenChange = ({ reason }: ComboboxOpenChangeDetails) => {
    if (reason === 'trigger-click') {
      filter('');
    }
  };
  const handleValueChange = ({ value }: ComboboxValueChangeDetails) => {
    setSelectedValue(replaceNewOptionValue(value, inputValue));
    if (value.includes(NEW_OPTION_VALUE)) {
      showInteractionResult('Combobox', `새 옵션 생성: ${inputValue}`);
      update(NEW_OPTION_VALUE, getNewOptionData(inputValue));
    }
  };
  return (
    <Combobox.Root
      collection={collection}
      onInputValueChange={handleInputChange}
      onOpenChange={handleOpenChange}
      value={selectedValue}
      onValueChange={handleValueChange}
      allowCustomValue
    >
      <Combobox.Label>레이블</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input placeholder="예시: 버그" />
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
              <Combobox.Item key={item.value} item={item}>
                {isNewOptionValue(item.value) ? (
                  <Combobox.ItemText>
                    + 만들기 &quot;{item.label}&quot;
                  </Combobox.ItemText>
                ) : (
                  <Combobox.ItemText>
                    {item.label} {item.__new__ ? '(new)' : ''}
                  </Combobox.ItemText>
                )}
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
