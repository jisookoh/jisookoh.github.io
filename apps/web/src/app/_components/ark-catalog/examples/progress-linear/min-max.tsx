'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Progress } from '@repo/ui/progress';
export const MinMax = () => (
  <Progress.Root
    aria-label="선형 진행률"
    defaultValue={20}
    min={10}
    max={30}
  >
    <Progress.Label>진행률</Progress.Label>
    <Progress.ValueText />
    <Progress.Track>
      <Progress.Range />
    </Progress.Track>
  </Progress.Root>
);
