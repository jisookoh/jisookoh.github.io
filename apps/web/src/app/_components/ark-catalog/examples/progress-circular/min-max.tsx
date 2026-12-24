'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Progress } from '@repo/ui/progress';
import styles from '../../styles/progress-circular';
export const MinMax = () => (
  <Progress.Root
    aria-label="원형 진행률"
    defaultValue={20}
    min={10}
    max={30}
  >
    <div className={styles.CircleContainer}>
      <Progress.Circle>
        <Progress.CircleTrack />
        <Progress.CircleRange />
      </Progress.Circle>
      <Progress.ValueText />
    </div>
  </Progress.Root>
);
