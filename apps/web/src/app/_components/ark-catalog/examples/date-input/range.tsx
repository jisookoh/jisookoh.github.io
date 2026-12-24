'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput } from '@repo/ui/date-input';
export const Range = () => (
  <DateInput.Root selectionMode="range">
    <DateInput.Label>날짜 범위</DateInput.Label>
    <DateInput.Control>
      <DateInput.SegmentGroup index={0}>
        <DateInput.SegmentContext>
          {(segment) => <DateInput.Segment segment={segment} />}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
      <span>→</span>
      <DateInput.SegmentGroup index={1}>
        <DateInput.SegmentContext>
          {(segment) => <DateInput.Segment segment={segment} />}
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput index={0} />
    <DateInput.HiddenInput index={1} />
  </DateInput.Root>
);
