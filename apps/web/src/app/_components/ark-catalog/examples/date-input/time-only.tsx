'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput } from '@repo/ui/date-input';
import { DateFormatter, getLocalTimeZone } from '@internationalized/date';
const timeFormatter = new DateFormatter('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
export const TimeOnly = () => (
  <DateInput.Root
    granularity="minute"
    hourCycle={24}
    formatter={timeFormatter}
    timeZone={getLocalTimeZone()}
  >
    <DateInput.Label>시간</DateInput.Label>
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
