'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput } from '@repo/ui/date-input';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  label = '날짜',
}: ExampleOptions = {}) {
  return (
    <DateInput.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
    >
      <DateInput.Label>{label}</DateInput.Label>
      <DateInput.Control>
        <DateInput.SegmentGroup>
          <DateInput.SegmentContext>
            {(segment) => <DateInput.Segment segment={segment} />}
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Control>
      <DateInput.HiddenInput />
    </DateInput.Root>
  );
}
