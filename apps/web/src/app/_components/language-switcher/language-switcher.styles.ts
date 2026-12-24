import { css } from '@repo/styled-system/css';

export const languageSwitcherStyles = {
  root: css({ display: 'flex', flexWrap: 'wrap', gap: '2', mb: '4' }),
  link: css({
    borderRadius: 'md',
    color: 'mutedText',
    fontSize: 'sm',
    px: '3',
    py: '2',
    _hover: { color: 'interactive', bg: 'surface' },
    _focusVisible: { outline: '2px solid', outlineColor: 'focusRing', outlineOffset: '2' },
    '&[aria-current=true]': { color: 'interactive', fontWeight: 'semibold', bg: 'surface' },
  }),
} as const;
