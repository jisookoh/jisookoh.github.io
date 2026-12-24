'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput } from '@repo/ui/date-input';
import { parseDate, type DateValue } from '@internationalized/date';
import { useState } from 'react';
export const Controlled = () => {
  const [value, setValue] = useState<DateValue[]>([parseDate('2024-06-15')]);
  return (
    <DateInput.Root
      value={value}
      onValueChange={(details) => setValue(details.value)}
    >
      <DateInput.Label>날짜</DateInput.Label>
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
};
