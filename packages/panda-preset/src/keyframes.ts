export const keyframes = {
  skeletonPulse: {
    from: {
      opacity: '0.55',
    },
    to: {
      opacity: '1',
    },
  },
  buttonSpinnerSpin: {
    to: {
      transform: 'rotate(360deg)',
    },
  },
  accordionSlideDown: {
    from: {
      height: '0',
      opacity: '0',
    },
    to: {
      height: 'var(--height)',
      opacity: '1',
    },
  },
  accordionSlideUp: {
    from: {
      height: 'var(--height)',
      opacity: '1',
    },
    to: {
      height: '0',
      opacity: '0',
    },
  },
  accordionSlideRight: {
    from: {
      width: '0',
      opacity: '0',
    },
    to: {
      width: 'var(--width)',
      opacity: '1',
    },
  },
  accordionSlideLeft: {
    from: {
      width: 'var(--width)',
      opacity: '1',
    },
    to: {
      width: '0',
      opacity: '0',
    },
  },
  dialogBackdropIn: {
    from: {
      opacity: '0',
    },
    to: {
      opacity: '1',
    },
  },
  dialogBackdropOut: {
    from: {
      opacity: '1',
    },
    to: {
      opacity: '0',
    },
  },
  dialogContentIn: {
    from: {
      opacity: '0',
      transform: 'translateY(0.5rem) scale(0.98)',
    },
    to: {
      opacity: '1',
      transform: 'translateY(0) scale(1)',
    },
  },
  dialogContentOut: {
    from: {
      opacity: '1',
      transform: 'translateY(0) scale(1)',
    },
    to: {
      opacity: '0',
      transform: 'translateY(0.5rem) scale(0.98)',
    },
  },
  tabContentIn: {
    from: {
      opacity: '0',
      transform: 'translateY(0.25rem)',
    },
    to: {
      opacity: '1',
      transform: 'translateY(0)',
    },
  },
  progressIndeterminate: {
    from: { transform: 'translateX(-100%)' },
    to: { transform: 'translateX(100%)' },
  },
  marqueeScroll: {
    from: { transform: 'translateX(0)' },
    to: { transform: 'translateX(var(--marquee-translate))' },
  },
  navigationMenuContentIn: {
    from: {
      opacity: '0',
      transform: 'translateY(-0.25rem) scale(0.98)',
    },
    to: {
      opacity: '1',
      transform: 'translateY(0) scale(1)',
    },
  },
  navigationMenuContentOut: {
    from: {
      opacity: '1',
      transform: 'translateY(0) scale(1)',
    },
    to: {
      opacity: '0',
      transform: 'translateY(-0.25rem) scale(0.98)',
    },
  },
  overlayFadeIn: {
    from: { opacity: '0' },
    to: { opacity: '1' },
  },
  overlayFadeOut: {
    from: { opacity: '1' },
    to: { opacity: '0' },
  },
  floatingSurfaceIn: {
    from: { opacity: '0', transform: 'translateY(0.25rem) scale(0.98)' },
    to: { opacity: '1', transform: 'translateY(0) scale(1)' },
  },
  floatingSurfaceOut: {
    from: { opacity: '1', transform: 'translateY(0) scale(1)' },
    to: { opacity: '0', transform: 'translateY(0.25rem) scale(0.98)' },
  },
  drawerSlideInBottom: {
    from: { transform: 'translate3d(0, 100%, 0)' },
    to: { transform: 'translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)' },
  },
  drawerSlideOutBottom: {
    from: {
      transform: 'translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)',
    },
    to: { transform: 'translate3d(0, 100%, 0)' },
  },
  drawerSlideInTop: {
    from: { transform: 'translate3d(0, -100%, 0)' },
    to: { transform: 'translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)' },
  },
  drawerSlideOutTop: {
    from: {
      transform: 'translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)',
    },
    to: { transform: 'translate3d(0, -100%, 0)' },
  },
  drawerSlideInLeft: {
    from: { transform: 'translate3d(-100%, 0, 0)' },
    to: { transform: 'translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)' },
  },
  drawerSlideOutLeft: {
    from: {
      transform: 'translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)',
    },
    to: { transform: 'translate3d(-100%, 0, 0)' },
  },
  drawerSlideInRight: {
    from: { transform: 'translate3d(100%, 0, 0)' },
    to: { transform: 'translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)' },
  },
  drawerSlideOutRight: {
    from: {
      transform: 'translate3d(var(--drawer-translate-x, 0), var(--drawer-translate-y, 0), 0)',
    },
    to: { transform: 'translate3d(100%, 0, 0)' },
  },
  pageFadeIn: {
    from: {
      opacity: '0.65',
      transform: 'translateY(6px)',
    },
    to: {
      opacity: '1',
      transform: 'none',
    },
  },
  scrollHintBounce: {
    '0%, 100%': {
      transform: 'translateY(0)',
    },
    '50%': {
      transform: 'translateY(3px)',
    },
  },
};
