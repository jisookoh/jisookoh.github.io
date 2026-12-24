'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import { Progress } from '@repo/ui/progress';
import type { ExampleOptions } from '../../options';

const rootClass = css({
  justifyItems: 'center',
  width: 'full',
});

const circleStackClass = css({
  display: 'inline-grid',
  placeItems: 'center',
  '& > *': {
    gridArea: '1 / 1',
  },
});

const valueTextClass = css({
  color: 'text',
  fontWeight: 'bold',
  lineHeight: 'none',
});

const valueTextSizeMap = {
  sm: css({ fontSize: 'xs' }),
  md: css({ fontSize: 'lg' }),
  lg: css({ fontSize: '2xl' }),
} as const;

export function Basic({
  size = 'md',
  variant = 'neutral',
  value = 65,
}: ExampleOptions = {}) {
  const progressVariant =
    variant === 'success' || variant === 'warning' || variant === 'danger' ? variant : 'neutral';
  const progressSize = size === 'sm' || size === 'lg' ? size : 'md';
  return (
    <Progress.Root
      className={rootClass}
      aria-label="원형 진행률"
      size={progressSize}
      variant={progressVariant}
      value={value}
    >
      <div className={circleStackClass}>
        <Progress.Circle>
          <Progress.CircleTrack />
          <Progress.CircleRange />
        </Progress.Circle>
        <Progress.ValueText className={`${valueTextClass} ${valueTextSizeMap[progressSize]}`} />
      </div>
    </Progress.Root>
  );
}
