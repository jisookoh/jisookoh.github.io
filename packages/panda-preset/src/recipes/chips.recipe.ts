import { defineRecipe } from '@pandacss/dev';

export const chipsRecipe = defineRecipe({
  className: 'chips',
  base: {
    alignItems: 'center',
    borderRadius: 'full',
    display: 'inline-flex',
    fontWeight: 'semibold',
    justifyContent: 'center',
    lineHeight: 'none',
    whiteSpace: 'nowrap',
  },
  variants: {
    size: {
      sm: { fontSize: '[11px]', px: '2', py: '0.5' },
      md: { fontSize: '[12px]', px: '2.5', py: '1' },
      lg: { fontSize: '[13px]', px: '3', py: '1.5' },
    },
    tone: {
      success: { bg: 'successSurface', color: 'successText' },
      error: { bg: 'dangerSurface', color: 'dangerText' },
      warning: { bg: 'warningSurface', color: 'warningText' },
      info: { bg: 'infoSurface', color: 'infoText' },
    },
  },
  defaultVariants: {
    size: 'md',
    tone: 'info',
  },
});
