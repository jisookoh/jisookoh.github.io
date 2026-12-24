'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Listbox, createListCollection, useListboxContext } from '@repo/ui/listbox';
import { CheckIcon, MinusIcon } from '@repo/ui/icons';
import styles from '../../styles/listbox';
const frameworks = createListCollection({
  items: [
    { label: 'React', value: 'react' },
    { label: 'Vue', value: 'vue' },
    { label: 'Angular', value: 'angular' },
    { label: 'Svelte', value: 'svelte' },
    { label: 'Next.js', value: 'nextjs' },
    { label: 'Nuxt.js', value: 'nuxtjs' },
    { label: 'Remix', value: 'remix' },
    { label: 'Gatsby', value: 'gatsby' },
  ],
});
const SelectAllHeader = () => {
  const listbox = useListboxContext();
  const isAllSelected = listbox.value.length === frameworks.items.length;
  const isSomeSelected = listbox.value.length > 0 && listbox.value.length < frameworks.items.length;
  const handleSelectAll = () => {
    if (isAllSelected) {
      listbox.setValue([]);
    } else {
      listbox.setValue(frameworks.items.map((item) => item.value));
    }
  };
  return (
    <button className={styles.SelectAllHeader} type="button" onClick={handleSelectAll}>
      <span className={styles.SelectAllHeaderIndicator}>
        {isAllSelected ? <CheckIcon /> : isSomeSelected ? <MinusIcon /> : null}
      </span>
      <span className={styles.Label}>전체 선택</span>
    </button>
  );
};
export const SelectAll = () => {
  return (
    <Listbox.Root collection={frameworks} selectionMode="multiple">
      <SelectAllHeader />
      <Listbox.Content>
        {frameworks.items.map((item) => (
          <Listbox.Item key={item.value} item={item}>
            <Listbox.ItemText>{item.label}</Listbox.ItemText>
            <Listbox.ItemIndicator>
              <CheckIcon />
            </Listbox.ItemIndicator>
          </Listbox.Item>
        ))}
      </Listbox.Content>
    </Listbox.Root>
  );
};
