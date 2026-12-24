import { defineTokens } from '@pandacss/dev';

export const durations = defineTokens.durations({
  instant: { value: '0ms' },
  fast: { value: '120ms' },
  normal: { value: '200ms' },
  slow: { value: '320ms' },
  skeleton: { value: '1.5s' },
});

export const easings = defineTokens.easings({
  standard: { value: 'cubic-bezier(0.2, 0, 0, 1)' },
  in: { value: 'cubic-bezier(0.4, 0, 1, 1)' },
  out: { value: 'cubic-bezier(0, 0, 0.2, 1)' },
  inOut: { value: 'cubic-bezier(0.4, 0, 0.2, 1)' },
});
