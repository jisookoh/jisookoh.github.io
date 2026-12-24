'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DateInput } from '@repo/ui/date-input';
import { parseDate } from '@internationalized/date';
import { useState } from 'react';
import styles from '../../styles/date-input';
export const LeadingZeros = () => {
  const [shouldForceLeadingZeros, setShouldForceLeadingZeros] = useState(true);
  return (
    <div className="stack">
      <label className={styles.CheckboxLabel}>
        <input
          className={styles.Checkbox}
          checked={shouldForceLeadingZeros}
          onChange={(event) => setShouldForceLeadingZeros(event.target.checked)}
          type="checkbox"
        />
        앞자리 0 표시
      </label>
      <DateInput.Root
        defaultValue={[parseDate('2024-06-05')]}
        shouldForceLeadingZeros={shouldForceLeadingZeros}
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
    </div>
  );
};
