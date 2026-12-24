import { defineSlotRecipe } from '@pandacss/dev';

import { controlFontSize, controlHeight, controlPaddingX } from '../shared/control-size';
import {
  disabledControlStyles,
  disabledSelector,
  invalidSelector,
  invalidSurfaceStyles,
  readOnlyControlStyles,
  readOnlySelector,
} from '../shared/state-styles';

const editableTrigger = {
  alignItems: 'center',
  borderColor: 'border',
  borderRadius: 'md',
  borderStyle: 'solid',
  borderWidth: '1px',
  display: 'inline-flex',
  justifyContent: 'center',
  transitionDuration: 'fast',
  transitionProperty: 'background-color, border-color, color, box-shadow',
  _active: { bg: 'neutral.200' },
  _focusVisible: { boxShadow: 'focus', outline: 'none' },
  _inactiveHover: { bg: 'subtleSurface' },
  [disabledSelector]: disabledControlStyles,
  _motionReduce: { transitionDuration: 'instant' },
} as const;

export const editableSlotRecipe = defineSlotRecipe({
  className: 'editable',
  slots: [
    'root',
    'label',
    'area',
    'preview',
    'input',
    'control',
    'editTrigger',
    'submitTrigger',
    'cancelTrigger',
  ],
  base: {
    root: {
      color: 'text',
      display: 'grid',
      gap: '2',
      width: 'full',
      [disabledSelector]: disabledControlStyles,
    },
    label: { fontSize: 'sm', fontWeight: 'medium', width: 'fit-content' },
    area: { alignItems: 'center', display: 'grid', minW: '0' },
    preview: {
      alignItems: 'center',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      display: 'flex',
      minW: '0',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow',
      _focusVisible: { boxShadow: 'focus', outline: 'none' },
      [invalidSelector]: invalidSurfaceStyles,
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: { transitionDuration: 'instant' },
    },
    input: {
      bg: 'surface',
      borderColor: 'border',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      color: 'text',
      minW: '0',
      outline: 'none',
      transitionDuration: 'fast',
      transitionProperty: 'background-color, border-color, box-shadow',
      width: 'full',
      _focusVisible: { borderColor: 'focusRing', boxShadow: 'focus' },
      [disabledSelector]: disabledControlStyles,
      [invalidSelector]: { ...invalidSurfaceStyles, textDecoration: 'underline' },
      [readOnlySelector]: readOnlyControlStyles,
      _motionReduce: { transitionDuration: 'instant' },
    },
    control: { display: 'flex', flexWrap: 'wrap', gap: '2' },
    editTrigger: editableTrigger,
    submitTrigger: editableTrigger,
    cancelTrigger: editableTrigger,
  },
  variants: {
    size: {
      sm: {
        input: { fontSize: controlFontSize.sm, minH: controlHeight.sm, px: controlPaddingX.sm },
        preview: { fontSize: controlFontSize.sm, minH: controlHeight.sm, px: controlPaddingX.sm },
        editTrigger: {
          fontSize: controlFontSize.sm,
          minH: controlHeight.sm,
          px: controlPaddingX.sm,
        },
        submitTrigger: {
          fontSize: controlFontSize.sm,
          minH: controlHeight.sm,
          px: controlPaddingX.sm,
        },
        cancelTrigger: {
          fontSize: controlFontSize.sm,
          minH: controlHeight.sm,
          px: controlPaddingX.sm,
        },
      },
      md: {
        input: { fontSize: controlFontSize.md, minH: controlHeight.md, px: controlPaddingX.md },
        preview: { fontSize: controlFontSize.md, minH: controlHeight.md, px: controlPaddingX.md },
        editTrigger: {
          fontSize: controlFontSize.md,
          minH: controlHeight.md,
          px: controlPaddingX.md,
        },
        submitTrigger: {
          fontSize: controlFontSize.md,
          minH: controlHeight.md,
          px: controlPaddingX.md,
        },
        cancelTrigger: {
          fontSize: controlFontSize.md,
          minH: controlHeight.md,
          px: controlPaddingX.md,
        },
      },
      lg: {
        input: { fontSize: controlFontSize.lg, minH: controlHeight.lg, px: controlPaddingX.lg },
        preview: { fontSize: controlFontSize.lg, minH: controlHeight.lg, px: controlPaddingX.lg },
        editTrigger: {
          fontSize: controlFontSize.lg,
          minH: controlHeight.lg,
          px: controlPaddingX.lg,
        },
        submitTrigger: {
          fontSize: controlFontSize.lg,
          minH: controlHeight.lg,
          px: controlPaddingX.lg,
        },
        cancelTrigger: {
          fontSize: controlFontSize.lg,
          minH: controlHeight.lg,
          px: controlPaddingX.lg,
        },
      },
    },
    variant: {
      outline: {},
      subtle: {
        input: { bg: 'subtleSurface', borderColor: 'transparent' },
        preview: { bg: 'subtleSurface', borderColor: 'transparent' },
      },
    },
  },
  defaultVariants: { size: 'md', variant: 'outline' },
});
