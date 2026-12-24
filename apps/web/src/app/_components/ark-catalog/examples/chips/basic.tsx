'use client';

import { Chips } from '@repo/ui/chips';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  tone = 'info',
  label = '완료',
}: ExampleOptions = {}) {
  const chipsTone =
    tone === 'success' || tone === 'warning' || tone === 'error' ? tone : 'info';
  return (
    <Chips size={size} tone={chipsTone}>
      {label}
    </Chips>
  );
}
