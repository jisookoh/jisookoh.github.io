'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput } from '@repo/ui/date-input';
import { LocaleProvider } from '@ark-ui/react/locale';
export const Localized = () => (
  <LocaleProvider locale="fr-FR">
    <DateInput.Root granularity="minute" hourCycle={24}>
      <DateInput.Label>Date et heure</DateInput.Label>
      <DateInput.Control>
        <DateInput.SegmentGroup>
          <DateInput.SegmentContext>
            {(segment) => <DateInput.Segment segment={segment} />}
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Control>
      <DateInput.HiddenInput />
    </DateInput.Root>
  </LocaleProvider>
);
