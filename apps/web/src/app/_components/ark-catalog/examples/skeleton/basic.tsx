'use client';

import { Skeleton } from '@repo/ui/skeleton';
import { css } from '@repo/styled-system/css';
import type { ExampleOptions } from '../../options';

export function Basic({
  shape = 'rounded',
  animation = 'pulse',
}: ExampleOptions = {}) {
  return (
    <Skeleton
      shape={shape}
      animation={animation}
      className={css({ width: shape === 'circle' ? '14' : '40', height: shape === 'circle' ? '14' : '6' })}
    />
  );
}
