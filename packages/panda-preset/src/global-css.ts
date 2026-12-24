import { defineGlobalStyles } from '@pandacss/dev';

export const globalCss = defineGlobalStyles({
  '*, *::before, *::after': {
    boxSizing: 'border-box',
  },
  html: {
    colorScheme: 'light',
    scrollbarGutter: 'stable',
    WebkitTextSizeAdjust: '100%',
  },
  'html[data-theme=dark]': {
    colorScheme: 'dark',
  },
  'html:has([data-scope=tour][data-part=backdrop][data-state=open]), body:has([data-scope=tour][data-part=backdrop][data-state=open])':
    {
      overflow: 'hidden',
      overscrollBehavior: 'none',
    },
  'body:has([data-scope=tour][data-part=backdrop][data-state=open])': {
    position: 'relative',
  },
  body: {
    minHeight: '100dvh',
    bg: 'background',
    color: 'text',
    WebkitTapHighlightColor: 'transparent',
    paddingTop: 'env(safe-area-inset-top, 0px)',
    paddingRight: 'env(safe-area-inset-right, 0px)',
    paddingBottom: 'env(safe-area-inset-bottom, 0px)',
    paddingLeft: 'env(safe-area-inset-left, 0px)',
  },
  'button, input, select, textarea': {
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontWeight: 'inherit',
    lineHeight: 'inherit',
  },
  'input:is(:-webkit-autofill, :-webkit-autofill:hover, :-webkit-autofill:focus, :autofill)': {
    bg: '[transparent]',
    boxShadow: '[0 0 0 1000px var(--colors-surface) inset]',
    caretColor: 'text',
    transition: '[background-color 9999s ease-out 0s]',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'text',
  },
  button: {
    appearance: 'none',
    border: '0',
    bg: 'transparent',
    color: 'inherit',
    padding: '0',
    cursor: 'pointer',
  },
  ':focus-visible': {
    outlineColor: 'focusRing',
    outlineOffset: '2px',
    outlineStyle: 'solid',
    outlineWidth: '2px',
  },
  ":is(button, input, select, textarea, [role='button']):is(:disabled, [aria-disabled=true])": {
    bg: 'disabledBackground',
    color: 'disabledText',
    cursor: 'not-allowed',
  },
  '[data-visually-hidden]': {
    border: '0',
    clip: 'rect(0 0 0 0)',
    height: '1px',
    margin: '-1px',
    overflow: 'hidden',
    padding: '0',
    position: 'absolute',
    whiteSpace: 'nowrap',
    width: '1px',
  },
  '@media (prefers-reduced-motion: reduce)': {
    '*, *::before, *::after': {
      animationDuration: '0.01ms!',
      animationIterationCount: '1!',
      scrollBehavior: 'auto!',
      transitionDuration: '0.01ms!',
    },
  },
});
