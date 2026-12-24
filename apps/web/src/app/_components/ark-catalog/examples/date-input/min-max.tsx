'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput } from '@repo/ui/date-input';
import { parseDate } from '@internationalized/date';
export const MinMax = () => (
  <DateInput.Root
    min={parseDate('2024-01-01')}
    max={parseDate('2024-12-31')}
  >
    <DateInput.Label>날짜 (2024년만 선택 가능)</DateInput.Label>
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
