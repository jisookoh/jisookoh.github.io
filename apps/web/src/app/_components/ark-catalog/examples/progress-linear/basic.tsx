'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Progress } from '@repo/ui/progress';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'neutral',
  value = 60,
}: ExampleOptions = {}) {
  const progressVariant =
    variant === 'success' || variant === 'warning' || variant === 'danger' ? variant : 'neutral';
  return (
    <Progress.Root aria-label="선형 진행률" size={size} variant={progressVariant} value={value}>
      <Progress.Label>진행률</Progress.Label>
      <Progress.ValueText />
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress.Root>
  );
}
