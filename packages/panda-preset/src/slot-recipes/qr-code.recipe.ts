import { defineSlotRecipe } from '@pandacss/dev';

import { disabledControlStyles, disabledSelector } from '../shared/state-styles';

export const qrCodeSlotRecipe = defineSlotRecipe({
  className: 'qr-code',
  slots: ['root', 'frame', 'pattern', 'overlay', 'downloadTrigger'],
  base: {
    root: {
      alignItems: 'center',
      color: 'text',
      display: 'inline-grid',
      gap: '3',
      justifyItems: 'center',
      maxW: 'full',
    },
    frame: {
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'lg',
      borderStyle: 'solid',
      borderWidth: '1px',
      height: 'auto',
      maxW: 'full',
      p: '3',
    },
    pattern: { fill: 'text' },
    overlay: {
      alignItems: 'center',
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      display: 'flex',
      justifyContent: 'center',
      overflow: 'hidden',
      p: '1',
    },
    downloadTrigger: {
      alignItems: 'center',
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      color: 'text',
      cursor: 'pointer',
      display: 'inline-flex',
      gap: '2',
      justifyContent: 'center',
      minH: '11',
      outline: 'none',
      px: '4',
      _inactiveHover: { bg: 'subtleSurface' },
      _active: { bg: 'neutral.200' },
      _focusVisible: { boxShadow: 'focus' },
      [disabledSelector]: disabledControlStyles,
    },
  },
  variants: {
    size: {
      sm: { frame: { width: '32' }, downloadTrigger: { fontSize: 'sm' } },
      md: { frame: { width: '48' }, downloadTrigger: { fontSize: 'sm' } },
      lg: { frame: { width: '64' }, downloadTrigger: { fontSize: 'md' } },
    },
    variant: {
      outline: {},
      subtle: { frame: { bg: 'subtleSurface', borderColor: 'transparent' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
