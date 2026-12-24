'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { Select, createListCollection } from '@repo/ui/select';
import { CheckIcon, ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

const frameworks = createListCollection({
  items: [
    { label: 'React', value: 'react' },
    { label: 'Solid', value: 'solid' },
    { label: 'Vue', value: 'vue' },
    { label: 'Svelte', value: 'svelte' },
  ],
});

export function Basic({
  size = 'md',
  variant = 'outline',
  multiple = false,
  closeOnSelect = true,
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  label = '프레임워크',
}: ExampleOptions = {}) {
  return (
    <Select.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      collection={frameworks}
      multiple={multiple}
      closeOnSelect={closeOnSelect}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
    >
      <Select.Label>{label}</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="선택" />
          <Select.Indicator>
            <ChevronsUpDownIcon />
          </Select.Indicator>
        </Select.Trigger>
        <Select.ClearTrigger aria-label="선택 지우기">
          <XIcon />
        </Select.ClearTrigger>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            <Select.ItemGroup>
              <Select.ItemGroupLabel>{label}</Select.ItemGroupLabel>
              {frameworks.items.map((item) => (
                <Select.Item key={item.value} item={item}>
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator>
                    <CheckIcon />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.ItemGroup>
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  );
}
