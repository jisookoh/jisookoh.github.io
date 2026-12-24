'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Listbox, createListCollection, useListbox } from '@repo/ui/listbox';
import { CheckIcon } from '@repo/ui/icons';
import button from '../../styles/button';
export const RootProvider = () => {
  const collection = createListCollection({
    items: [
      { label: '낮음', value: 'low' },
      { label: '보통', value: 'medium' },
      { label: '높음', value: 'high' },
      { label: '긴급', value: 'critical' },
    ],
  });
  const listbox = useListbox({ collection });
  return (
    <div className="stack">
      <button className={button.Root} onClick={() => listbox.setValue(['high'])}>
        높음으로 설정
      </button>
      <Listbox.RootProvider value={listbox}>
        <Listbox.Label>우선순위 선택</Listbox.Label>
        <Listbox.Content>
          {collection.items.map((item) => (
            <Listbox.Item key={item.value} item={item}>
              <Listbox.ItemText>{item.label}</Listbox.ItemText>
              <Listbox.ItemIndicator>
                <CheckIcon />
              </Listbox.ItemIndicator>
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox.RootProvider>
    </div>
  );
};
