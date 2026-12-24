import { css } from '@repo/styled-system/css';

export const pageStyles = {
  description: css({
    color: 'mutedText',
    fontSize: 'md',
    lineHeight: 'relaxed',
    maxW: 'xl',
  }),
  eyebrow: css({
    color: 'interactive',
    fontSize: 'sm',
    fontWeight: 'semibold',
    letterSpacing: 'wide',
    textTransform: 'uppercase',
  }),
  heading: css({
    color: 'text',
    fontSize: { base: '2xl', md: '3xl' },
    fontWeight: 'bold',
    letterSpacing: 'tighter',
    lineHeight: 'tight',
  }),
  main: css({
    bg: 'background',
    minH: 'dvh',
    px: { base: '4', md: '8', lg: '12' },
    py: { base: '8', md: '12' },
  }),
  section: css({
    display: 'grid',
    gap: { base: '8', md: '12' },
    marginInline: 'auto',
    maxW: '[100rem]',
    width: 'full',
  }),
  hero: css({
    bg: 'surface',
    borderColor: 'border',
    borderRadius: 'xl',
    borderWidth: '1px',
    display: 'grid',
    gap: '5',
    overflow: 'hidden',
    p: { base: '6', md: '10' },
    position: 'relative',
  }),
} as const;
