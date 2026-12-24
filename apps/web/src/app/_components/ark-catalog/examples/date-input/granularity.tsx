'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput } from '@repo/ui/date-input';
export const Granularity = () => (
  <DateInput.Root granularity="second">
    <DateInput.Label>날짜와 시간</DateInput.Label>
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
