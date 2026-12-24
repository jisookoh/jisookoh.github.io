'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Progress, useProgress } from '@repo/ui/progress';
import button from '../../styles/button';
export const RootProvider = () => {
  const progress = useProgress();
  return (
    <div className="stack">
      <button type="button" className={button.Root} onClick={() => progress.setToMax()}>
        최댓값으로 설정
      </button>
      <Progress.RootProvider aria-label="선형 진행률" value={progress}>
        <Progress.Label>진행률</Progress.Label>
        <Progress.ValueText />
        <Progress.Track>
          <Progress.Range />
        </Progress.Track>
      </Progress.RootProvider>
    </div>
  );
};
