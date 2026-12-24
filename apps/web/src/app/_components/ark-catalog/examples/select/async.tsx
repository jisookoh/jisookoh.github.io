'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Select, createListCollection } from '@repo/ui/select';
import { ChevronsUpDownIcon } from '@repo/ui/icons';
import { useEffect, useMemo, useState } from 'react';
import styles from '../../styles/select';
export const Async = () => {
  const [items, setItems] = useState<string[] | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const collection = useMemo(() => createListCollection<string>({ items: items ?? [] }), [items]);
  useEffect(() => {
    if (!open || items !== null) return;
    setLoading(true);
    const timeout = setTimeout(() => {
      setItems(['React', 'Solid', 'Vue', 'Svelte', 'Angular', 'Ember']);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timeout);
  }, [open, items]);
  return (
    <Select.Root
      collection={collection}
      onOpenChange={(details) => setOpen(details.open)}
    >
      <Select.Label>프레임워크</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="선택" />
          <Select.Indicator>
            <ChevronsUpDownIcon />
          </Select.Indicator>
        </Select.Trigger>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            {loading ? (
              <div role="status" className={styles.Item}>
                불러오는 중…
              </div>
            ) : (
              collection.items.map((item) => (
                <Select.Item key={item} item={item}>
                  <Select.ItemText>{item}</Select.ItemText>
                  <Select.ItemIndicator>✓</Select.ItemIndicator>
                </Select.Item>
              ))
            )}
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  );
};
