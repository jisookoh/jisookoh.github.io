'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { NumberInput } from '@repo/ui/number-input';
import { ChevronDownIcon, ChevronUpIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  label = '수량',
}: ExampleOptions = {}) {
  return (
    <NumberInput.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
    >
      <NumberInput.Label>{label}</NumberInput.Label>
      <NumberInput.Control>
        <NumberInput.Input />
        <NumberInput.IncrementTrigger>
          <ChevronUpIcon />
        </NumberInput.IncrementTrigger>
        <NumberInput.DecrementTrigger>
          <ChevronDownIcon />
        </NumberInput.DecrementTrigger>
      </NumberInput.Control>
    </NumberInput.Root>
  );
}
