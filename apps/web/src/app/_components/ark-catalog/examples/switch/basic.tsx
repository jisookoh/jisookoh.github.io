'use client';
import { Switch } from '@repo/ui/switch';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  defaultChecked = false,
  label = '알림 받기',
}: ExampleOptions = {}) {
  return (
    <Switch.Root
      size={size}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
      defaultChecked={defaultChecked}
    >
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>{label}</Switch.Label>
      <Switch.HiddenInput />
    </Switch.Root>
  );
}
