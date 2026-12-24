'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Progress } from '@repo/ui/progress';
export const ValueText = () => (
  <Progress.Root
    aria-label="선형 진행률"
    translations={{
      value({ value, max }) {
        if (value === null) return 'Loading...';
        return `${value} of ${max} items loaded`;
      },
    }}
  >
    <Progress.Label>진행률</Progress.Label>
    <Progress.ValueText />
    <Progress.Track>
      <Progress.Range />
    </Progress.Track>
  </Progress.Root>
);
