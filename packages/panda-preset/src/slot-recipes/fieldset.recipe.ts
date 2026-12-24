import { defineSlotRecipe } from '@pandacss/dev';

import { disabledSelector } from '../shared/state-styles';

export const fieldsetSlotRecipe = defineSlotRecipe({
  className: 'fieldset',
  slots: ['root', 'legend', 'helperText', 'errorText'],
  base: {
    root: {
      borderColor: 'border',
      borderRadius: 'lg',
      borderStyle: 'solid',
      borderWidth: '1px',
      color: 'text',
      display: 'grid',
      gap: '3',
      minW: '0',
      p: '4',
      [disabledSelector]: { opacity: '0.64' },
    },
    legend: { fontWeight: 'semibold', px: '1' },
    helperText: { color: 'mutedText' },
    errorText: { color: 'danger', fontWeight: 'medium' },
  },
  variants: {
    size: {
      sm: {
        root: { p: '3' },
        legend: { fontSize: 'sm' },
        helperText: { fontSize: 'sm' },
        errorText: { fontSize: 'sm' },
      },
      md: {
        legend: { fontSize: 'md' },
        helperText: { fontSize: 'sm' },
        errorText: { fontSize: 'sm' },
      },
      lg: {
        root: { p: '5' },
        legend: { fontSize: 'lg' },
        helperText: { fontSize: 'md' },
        errorText: { fontSize: 'md' },
      },
    },
  },
  defaultVariants: { size: 'md' },
});
