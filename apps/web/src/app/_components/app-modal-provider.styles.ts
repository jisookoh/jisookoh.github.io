import { css } from '@repo/styled-system/css';

export const appModalProviderStyles = {
  actionButton: css({
    minW: '20',
  }),
  actions: css({
    display: 'flex',
    flexWrap: 'wrap',
    gap: '3',
    justifyContent: 'flex-end',
    pt: '1',
  }),
  body: css({
    minW: '0',
  }),
  closeIcon: css({
    h: '4',
    w: '4',
  }),
  content: css({
    display: 'grid',
    gap: '5',
  }),
  dangerAction: css({
    bg: 'danger',
    color: 'neutral.0',
    _active: {
      bg: 'danger.900',
    },
    _inactiveHover: {
      bg: 'danger.700',
    },
  }),
} as const;
