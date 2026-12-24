'use client';
import { RadioGroup } from '@repo/ui/radio-group';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  disabled = false,
  readOnly = false,
  required = false,
  orientation = 'vertical',
  itemDisabled = false,
  label = '프레임워크',
}: ExampleOptions = {}) {
  return (
    <RadioGroup.Root
      size={size}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      orientation={orientation}
      defaultValue="React"
    >
      <RadioGroup.Label>{label}</RadioGroup.Label>
      {['React', 'Solid', 'Vue'].map((value) => (
        <RadioGroup.Item key={value} value={value} disabled={itemDisabled && value === 'Vue'}>
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{value}</RadioGroup.ItemText>
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
