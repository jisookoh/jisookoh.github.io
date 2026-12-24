'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Select, createListCollection, useSelect } from '@repo/ui/select';
import { ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import styles from '../../styles/select';
const frameworks = createListCollection({
  items: [
    { label: 'React', value: 'react' },
    { label: 'Solid', value: 'solid' },
    { label: 'Vue', value: 'vue' },
    { label: 'Svelte', value: 'svelte' },
  ],
});
export const RootProvider = () => {
  const select = useSelect({ collection: frameworks });
  return (
    <>
      <output>선택 항목: {JSON.stringify(select.value)}</output>

      <Select.RootProvider value={select}>
        <Select.Label>프레임워크</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="프레임워크 선택" />
          </Select.Trigger>
          <div className={styles.Indicators}>
            <Select.ClearTrigger>
              <XIcon />
            </Select.ClearTrigger>
            <Select.Indicator>
              <ChevronsUpDownIcon />
            </Select.Indicator>
          </div>
        </Select.Control>

        <Portal>
          <Select.Positioner>
            <Select.Content>
              <Select.ItemGroup>
                <Select.ItemGroupLabel>
                  프레임워크
                </Select.ItemGroupLabel>
                {frameworks.items.map((item) => (
                  <Select.Item key={item.value} item={item}>
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator>✓</Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.ItemGroup>
            </Select.Content>
          </Select.Positioner>
        </Portal>
        <Select.HiddenSelect />
      </Select.RootProvider>
    </>
  );
};
