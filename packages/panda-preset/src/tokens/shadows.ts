import { defineTokens } from '@pandacss/dev';

export const shadows = defineTokens.shadows({
  xs: { value: '0 1px 2px rgb(15 23 42 / 0.06)' },
  sm: { value: '0 1px 3px rgb(15 23 42 / 0.1), 0 1px 2px rgb(15 23 42 / 0.06)' },
  md: { value: '0 8px 24px rgb(15 23 42 / 0.12)' },
  lg: { value: '0 16px 40px rgb(15 23 42 / 0.16)' },
  focus: { value: '0 0 0 3px rgb(59 130 246 / 0.35)' },
  dangerFocus: { value: '0 0 0 3px rgb(239 68 68 / 0.24)' },
});
