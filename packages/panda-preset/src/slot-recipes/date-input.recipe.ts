import { defineSlotRecipe } from '@pandacss/dev';
import { controlFontSize, controlHeight, controlPaddingX } from '../shared/control-size';
import {
  disabledControlStyles,
  disabledSelector,
  invalidSurfaceStyles,
  invalidSelector,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';
export const dateInputSlotRecipe = defineSlotRecipe({
  className: 'dateInput',
  slots: ['root', 'label', 'control', 'segmentGroup', 'segment', 'hiddenInput'],
  base: {
    root: { display: 'grid', gap: '2', maxW: 'full' },
    label: { color: 'text', fontSize: 'sm', fontWeight: 'medium' },
    control: { alignItems: 'center', display: 'flex' },
    segmentGroup: {
      alignItems: 'center',
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      display: 'inline-flex',
      outline: 'none',
      _focusWithin: { borderColor: 'interactive', boxShadow: 'focus' },
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: readOnlyControlStyles,
    },
    segment: {
      borderRadius: 'sm',
      color: 'text',
      fontVariantNumeric: 'tabular-nums',
      minW: '1.5em',
      outline: 'none',
      px: '0.5',
      textAlign: 'center',
      '&[data-placeholder]': { color: 'mutedText' },
      '&[data-editable][data-placeholder]': { fontStyle: 'italic' },
      _focus: { bg: 'interactive', color: 'onInteractive' },
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: { textDecoration: 'underline wavy' },
      [readOnlySelector]: { cursor: 'default' },
    },
    hiddenInput: { srOnly: true },
  },
  variants: {
    size: {
      sm: {
        segmentGroup: {
          fontSize: controlFontSize.sm,
          minH: controlHeight.sm,
          px: controlPaddingX.sm,
        },
      },
      md: {
        segmentGroup: {
          fontSize: controlFontSize.md,
          minH: controlHeight.md,
          px: controlPaddingX.md,
        },
      },
      lg: {
        segmentGroup: {
          fontSize: controlFontSize.lg,
          minH: controlHeight.lg,
          px: controlPaddingX.lg,
        },
      },
    },
    variant: {
      outline: {},
      subtle: { segmentGroup: { bg: 'subtleSurface', borderColor: 'transparent' } },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
