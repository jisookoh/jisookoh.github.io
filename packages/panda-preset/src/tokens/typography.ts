import { defineTokens } from '@pandacss/dev';

export const fontSizes = defineTokens.fontSizes({
  xs: { value: '0.75rem' },
  sm: { value: '0.875rem' },
  md: { value: '1rem' },
  lg: { value: '1.125rem' },
  xl: { value: '1.25rem' },
  '2xl': { value: '1.5rem' },
  '3xl': { value: '1.875rem' },
});

export const fontWeights = defineTokens.fontWeights({
  normal: { value: 400 },
  medium: { value: 500 },
  semibold: { value: 600 },
  bold: { value: 700 },
});

export const lineHeights = defineTokens.lineHeights({
  none: { value: '1' },
  tight: { value: '1.25' },
  normal: { value: '1.5' },
  relaxed: { value: '1.625' },
});

export const letterSpacings = defineTokens.letterSpacings({
  tighter: { value: '-0.025em' },
  normal: { value: '0' },
  wide: { value: '0.025em' },
});
