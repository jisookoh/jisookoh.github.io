import { css } from '@repo/styled-system/css';
export const exampleStyles = css({
  '& > .stack, & .stack': {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '4',
  },
  '& .vstack': { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4' },
  '& .hstack': { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4' },
  '& output': {
    display: 'flex',
    flexDirection: 'column',
    gap: '2',
    border: '[1px solid var(--demo-border-emphasized)]',
    p: '3',
    mb: '4',
    fontFamily: 'mono',
    fontSize: 'xs',
    maxH: '48',
    overflowY: 'auto',
    maxW: 'full',
  },
  '& input, & select, & textarea, & button': { fontFamily: 'inherit' },
  '& svg.lucide': { flexShrink: '0', width: '[1.125rem]', height: '[1.125rem]' },
  '& [hidden]': { display: 'none!' },
  '& *': {
    _motionReduce: {
      animationDuration: 'instant!',
      animationIterationCount: '1!',
      transitionDuration: 'instant!',
      scrollBehavior: '[auto !important]',
    },
  },
});
