'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput } from '@repo/ui/date-input';
import { parseDate } from '@internationalized/date';
export const ReadOnly = () => (
  <DateInput.Root readOnly defaultValue={[parseDate('2024-06-15')]}>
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
