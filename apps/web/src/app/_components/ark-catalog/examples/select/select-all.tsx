'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Portal } from '@ark-ui/react/portal';
import { Select, createListCollection } from '@repo/ui/select';
import { ChevronsUpDownIcon } from '@repo/ui/icons';
import button from '../../styles/button';
const SelectAllButton = () => {
  return (
    <Select.Context>
      {(api) => (
        <button
          type="button"
          onClick={() => {
            api.selectAll();
            api.setOpen(false);
          }}
          className={cx(
            button.Root,
            css({
              width: '[100%]',
              marginBottom: '[0.25rem]',
            } as SystemStyleObject),
          )}
        >
          전체 선택
        </button>
      )}
    </Select.Context>
  );
};
export const SelectAll = () => {
  const collection = createListCollection({ items: ['React', 'Solid', 'Vue', 'Svelte'] });
  return (
    <Select.Root collection={collection}>
      <Select.Label>프레임워크</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="프레임워크 선택" />
          <Select.Indicator>
            <ChevronsUpDownIcon />
          </Select.Indicator>
        </Select.Trigger>
        <Select.ClearTrigger>지우기</Select.ClearTrigger>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            <SelectAllButton />
            {collection.items.map((item) => (
              <Select.Item key={item} item={item}>
                <Select.ItemText>{item}</Select.ItemText>
                <Select.ItemIndicator>✓</Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  );
};
