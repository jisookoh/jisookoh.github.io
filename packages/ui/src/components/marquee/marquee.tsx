'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BaseMarqueeContent,
  BaseMarqueeContext,
  BaseMarqueeEdge,
  BaseMarqueeItem,
  BaseMarqueeRoot,
  BaseMarqueeRootProvider,
  BaseMarqueeViewport,
} from './base-marquee';
import { MarqueeStyleProvider, useMarqueeStyles } from './marquee.context';
import { marqueeRecipe } from './marquee.recipe';
import type {
  MarqueeContentProps,
  MarqueeEdgeProps,
  MarqueeItemProps,
  MarqueeRootProps,
  MarqueeRootProviderProps,
  MarqueeViewportProps,
} from './marquee.types';
export const MarqueeRoot = forwardRef<HTMLDivElement, MarqueeRootProps>(function MarqueeRoot(
  { className, size, variant, ...p },
  r,
) {
  const s = marqueeRecipe({ size, variant });
  return (
    <MarqueeStyleProvider value={s}>
      <BaseMarqueeRoot {...p} ref={r} className={mergeClassNames(s.root, className)} />
    </MarqueeStyleProvider>
  );
});
MarqueeRoot.displayName = 'Marquee.Root';
export const MarqueeRootProvider = forwardRef<HTMLDivElement, MarqueeRootProviderProps>(
  function MarqueeRootProvider({ className, size, variant, ...p }, r) {
    const s = marqueeRecipe({ size, variant });
    return (
      <MarqueeStyleProvider value={s}>
        <BaseMarqueeRootProvider {...p} ref={r} className={mergeClassNames(s.root, className)} />
      </MarqueeStyleProvider>
    );
  },
);
MarqueeRootProvider.displayName = 'Marquee.RootProvider';
export const MarqueeViewport = forwardRef<HTMLDivElement, MarqueeViewportProps>(
  function MarqueeViewport({ className, ...p }, r) {
    const s = useMarqueeStyles();
    return (
      <BaseMarqueeViewport {...p} ref={r} className={mergeClassNames(s.viewport, className)} />
    );
  },
);
MarqueeViewport.displayName = 'Marquee.Viewport';
export const MarqueeContent = forwardRef<HTMLDivElement, MarqueeContentProps>(
  function MarqueeContent({ className, ...p }, r) {
    const s = useMarqueeStyles();
    return <BaseMarqueeContent {...p} ref={r} className={mergeClassNames(s.content, className)} />;
  },
);
MarqueeContent.displayName = 'Marquee.Content';
export const MarqueeItem = forwardRef<HTMLDivElement, MarqueeItemProps>(function MarqueeItem(
  { className, ...p },
  r,
) {
  const s = useMarqueeStyles();
  return <BaseMarqueeItem {...p} ref={r} className={mergeClassNames(s.item, className)} />;
});
MarqueeItem.displayName = 'Marquee.Item';
export const MarqueeEdge = forwardRef<HTMLDivElement, MarqueeEdgeProps>(function MarqueeEdge(
  { className, ...p },
  r,
) {
  const s = useMarqueeStyles();
  return <BaseMarqueeEdge {...p} ref={r} className={mergeClassNames(s.edge, className)} />;
});
MarqueeEdge.displayName = 'Marquee.Edge';
export const MarqueeContext = BaseMarqueeContext;
export const Marquee = {
  Content: MarqueeContent,
  Context: MarqueeContext,
  Edge: MarqueeEdge,
  Item: MarqueeItem,
  Root: MarqueeRoot,
  RootProvider: MarqueeRootProvider,
  Viewport: MarqueeViewport,
} as const;
