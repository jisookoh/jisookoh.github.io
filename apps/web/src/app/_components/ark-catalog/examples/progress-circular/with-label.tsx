'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Progress } from '@repo/ui/progress';
import styles from '../../styles/progress-circular';
export const WithLabel = () => (
  <Progress.Root aria-label="원형 진행률" defaultValue={42}>
    <Progress.Label>진행률</Progress.Label>
    <div className={styles.CircleContainer}>
      <Progress.Circle>
        <Progress.CircleTrack />
        <Progress.CircleRange />
      </Progress.Circle>
      <Progress.ValueText />
    </div>
  </Progress.Root>
);
