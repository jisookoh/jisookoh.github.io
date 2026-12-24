'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import { Select, createListCollection } from '@repo/ui/select';
import { ChevronsUpDownIcon } from '@repo/ui/icons';
export const WithField = () => {
  const collection = createListCollection({ items: ['React', 'Solid', 'Vue', 'Svelte'] });
  return (
    <Field.Root>
      <Select.Root collection={collection}>
        <Select.Label>레이블</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="프레임워크 선택" />
            <Select.Indicator>
              <ChevronsUpDownIcon />
            </Select.Indicator>
          </Select.Trigger>
        </Select.Control>
        <Select.Positioner>
          <Select.Content>
            {collection.items.map((item) => (
              <Select.Item key={item} item={item}>
                <Select.ItemText>{item}</Select.ItemText>
                <Select.ItemIndicator>✓</Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
        <Select.HiddenSelect />
      </Select.Root>
      <Field.HelperText>추가 안내</Field.HelperText>
      <Field.ErrorText>입력값을 확인해 주세요.</Field.ErrorText>
    </Field.Root>
  );
};
