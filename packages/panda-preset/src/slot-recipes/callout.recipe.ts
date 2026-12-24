import { defineSlotRecipe } from '@pandacss/dev';

export const calloutSlotRecipe = defineSlotRecipe({
  className: 'callout',
  slots: ['root', 'icon', 'title', 'description'],
  base: {
    root: {
      alignItems: 'start',
      borderRadius: 'md',
      borderStyle: 'solid',
      borderWidth: '1px',
      columnGap: '3',
      display: 'grid',
      gridTemplateColumns: 'auto 1fr',
      rowGap: '1',
    },
    icon: {
      alignItems: 'center',
      display: 'inline-flex',
      flexShrink: '0',
      gridColumn: '1',
      gridRow: '1 / span 2',
      justifyContent: 'center',
      '& svg': {
        h: '[inherit]',
        w: '[inherit]',
      },
    },
    title: {
      fontWeight: 'semibold',
      gridColumn: '2',
      lineHeight: 'normal',
    },
    description: {
      gridColumn: '2',
      lineHeight: 'relaxed',
    },
  },
  variants: {
    size: {
      sm: {
        root: { gap: '2', p: '3' },
        icon: { h: '4', w: '4' },
        title: { fontSize: 'xs' },
        description: { fontSize: 'xs' },
      },
      md: {
        root: { p: '4' },
        icon: { h: '5', w: '5' },
        title: { fontSize: 'sm' },
        description: { fontSize: 'sm' },
      },
      lg: {
        root: { p: '5' },
        icon: { h: '6', w: '6' },
        title: { fontSize: 'md' },
        description: { fontSize: 'md' },
      },
    },
    tone: {
      success: {},
      warning: {},
      danger: {},
      info: {},
    },
    visual: {
      solid: {},
      outline: {},
    },
  },
  compoundVariants: [
    {
      tone: 'success',
      visual: 'solid',
      css: {
        root: { bg: 'success', borderColor: 'success', color: 'neutral.0' },
        icon: { color: 'neutral.0' },
        description: { color: 'neutral.0' },
      },
    },
    {
      tone: 'warning',
      visual: 'solid',
      css: {
        root: { bg: 'warning', borderColor: 'warning', color: 'neutral.0' },
        icon: { color: 'neutral.0' },
        description: { color: 'neutral.0' },
      },
    },
    {
      tone: 'danger',
      visual: 'solid',
      css: {
        root: { bg: 'danger', borderColor: 'danger', color: 'neutral.0' },
        icon: { color: 'neutral.0' },
        description: { color: 'neutral.0' },
      },
    },
    {
      tone: 'info',
      visual: 'solid',
      css: {
        root: { bg: 'info', borderColor: 'info', color: 'neutral.0' },
        icon: { color: 'neutral.0' },
        description: { color: 'neutral.0' },
      },
    },
    {
      tone: 'success',
      visual: 'outline',
      css: {
        root: { bg: 'successSurface', borderColor: 'success', color: 'successText' },
        icon: { color: 'successText' },
        description: { color: 'successText' },
      },
    },
    {
      tone: 'warning',
      visual: 'outline',
      css: {
        root: { bg: 'warningSurface', borderColor: 'warning', color: 'warningText' },
        icon: { color: 'warningText' },
        description: { color: 'warningText' },
      },
    },
    {
      tone: 'danger',
      visual: 'outline',
      css: {
        root: { bg: 'dangerSurface', borderColor: 'danger', color: 'dangerText' },
        icon: { color: 'dangerText' },
        description: { color: 'dangerText' },
      },
    },
    {
      tone: 'info',
      visual: 'outline',
      css: {
        root: { bg: 'infoSurface', borderColor: 'info', color: 'infoText' },
        icon: { color: 'infoText' },
        description: { color: 'infoText' },
      },
    },
  ],
  defaultVariants: {
    size: 'md',
    tone: 'info',
    visual: 'outline',
  },
});
