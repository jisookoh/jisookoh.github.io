'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import { Combobox, createListCollection, useCombobox } from '@repo/ui/combobox';
import { Portal } from '@ark-ui/react/portal';
import { CheckIcon } from '@repo/ui/icons';
import { useEffect, useMemo, useRef, useState } from 'react';

const characters: Character[] = [
  { name: 'C-3PO', height: '167', mass: '75' },
  { name: 'Luke Skywalker', height: '172', mass: '77' },
  { name: 'Leia Organa', height: '150', mass: '49' },
  { name: 'R2-D2', height: '96', mass: '32' },
  { name: 'Darth Vader', height: '202', mass: '136' },
];

export const RehydrateValue = () => {
  const [items, setItems] = useState<Character[]>([characters[0]!]);
  const [loading, setLoading] = useState(false);
  const hydrated = useRef(false);
  const loadingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const collection = useMemo(
    () =>
      createListCollection<Character>({
        items,
        itemToString: (item) => item.name,
        itemToValue: (item) => item.name,
      }),
    [items],
  );
  const combobox = useCombobox({
    collection,
    defaultValue: ['C-3PO'],
    placeholder: 'Example: Luke',
    onInputValueChange: (e) => {
      if (loadingTimeout.current) clearTimeout(loadingTimeout.current);
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
      const query = e.inputValue.trim().toLocaleLowerCase();
      loadingTimeout.current = setTimeout(() => {
        setLoading(true);
        loadingTimeout.current = null;
      }, 150);
      searchTimeout.current = setTimeout(() => {
        setItems(
          characters.filter((character) => character.name.toLocaleLowerCase().includes(query)),
        );
        setLoading(false);
        searchTimeout.current = null;
      }, 300);
    },
  });
  useEffect(() => {
    return () => {
      if (loadingTimeout.current) clearTimeout(loadingTimeout.current);
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, []);

  useEffect(() => {
    if (!hydrated.current && collection.has('C-3PO')) {
      hydrated.current = true;
      combobox.syncSelectedItems();
    }
  }, [collection, combobox]);

  return (
    <Combobox.RootProvider value={combobox}>
      <Combobox.Label>스타워즈 등장인물 검색</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input placeholder="예시: Luke" />
      </Combobox.Control>

      <Portal>
        <Combobox.Positioner>
          <Combobox.Content>
            {loading ? (
              <span role="status" className={css({ padding: '[0.5rem]' })}>
                불러오는 중…
              </span>
            ) : collection.items.length === 0 ? (
              <span role="status" className={css({ padding: '[0.5rem]' })}>
                검색 결과가 없습니다.
              </span>
            ) : (
              collection.items.map((item) => (
                <Combobox.Item key={item.name} item={item}>
                  <Combobox.ItemText>
                    {item.name} - {item.height}cm / {item.mass}kg
                  </Combobox.ItemText>
                  <Combobox.ItemIndicator>
                    <CheckIcon />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              ))
            )}
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.RootProvider>
  );
};
interface Character {
  name: string;
  height: string;
  mass: string;
}
