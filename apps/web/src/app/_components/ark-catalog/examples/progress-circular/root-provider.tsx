'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Progress, useProgress } from '@repo/ui/progress';
import button from '../../styles/button';
import styles from '../../styles/progress-circular';
export const RootProvider = () => {
  const progress = useProgress();
  return (
    <div className="stack">
      <button type="button" className={button.Root} onClick={() => progress.setToMax()}>
        최댓값으로 설정
      </button>
      <Progress.RootProvider aria-label="원형 진행률" value={progress}>
        <div className={styles.CircleContainer}>
          <Progress.Circle>
            <Progress.CircleTrack />
            <Progress.CircleRange />
          </Progress.Circle>
          <Progress.ValueText />
        </div>
      </Progress.RootProvider>
    </div>
  );
};
