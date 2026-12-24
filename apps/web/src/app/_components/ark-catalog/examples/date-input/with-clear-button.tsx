'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput, useDateInput } from '@repo/ui/date-input';
import { XIcon } from '@repo/ui/icons';
import button from '../../styles/button';
export const WithClearButton = () => {
  const dateInput = useDateInput();
  return (
    <DateInput.RootProvider value={dateInput}>
      <DateInput.Label>날짜</DateInput.Label>
      <DateInput.Control>
        <DateInput.SegmentGroup>
          <DateInput.SegmentContext>
            {(segment) => <DateInput.Segment segment={segment} />}
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
        <button
          aria-label="날짜 지우기"
          className={button.Root}
          type="button"
          onClick={() => dateInput.clearValue()}
        >
          <XIcon />
        </button>
      </DateInput.Control>
      <DateInput.HiddenInput />
    </DateInput.RootProvider>
  );
};
