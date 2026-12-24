'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Combobox, useCombobox, useListCollection } from '@repo/ui/combobox';
import { useFilter } from '@ark-ui/react/locale';
import { Portal } from '@ark-ui/react/portal';
import { CheckIcon, ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import button from '../../styles/button';
import styles from '../../styles/combobox';
const initialItems = [
  { label: '디자이너', value: 'designer' },
  { label: '개발자', value: 'developer' },
  { label: '제품 관리자', value: 'pm' },
  { label: '데이터 과학자', value: 'data-scientist' },
  { label: '데브옵스 엔지니어', value: 'devops' },
  { label: '마케팅 책임자', value: 'marketing' },
];
export const RootProvider = () => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter } = useListCollection({
    initialItems,
    filter: contains,
  });
  const combobox = useCombobox({
    collection,
    onInputValueChange(details) {
      filter(details.inputValue);
    },
  });
  return (
    <div className="stack">
      <button className={button.Root} onClick={() => combobox.focus()}>
        초점 이동
      </button>

      <Combobox.RootProvider value={combobox}>
        <Combobox.Label>직무</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="예시: 디자이너" />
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
                  <Combobox.ItemText>{item.label}</Combobox.ItemText>
                  <Combobox.ItemIndicator>
                    <CheckIcon />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              ))}
            </Combobox.Content>
          </Combobox.Positioner>
        </Portal>
      </Combobox.RootProvider>
    </div>
  );
};
