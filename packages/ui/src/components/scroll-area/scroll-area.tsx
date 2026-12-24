'use client';
import { forwardRef } from 'react';
import { mergeClassNames } from '../../internal';
import {
  BaseScrollAreaContent,
  BaseScrollAreaContext,
  BaseScrollAreaCorner,
  BaseScrollAreaRoot,
  BaseScrollAreaRootProvider,
  BaseScrollAreaScrollbar,
  BaseScrollAreaThumb,
  BaseScrollAreaViewport,
} from './base-scroll-area';
import { ScrollAreaStyleProvider, useScrollAreaStyles } from './scroll-area.context';
import { scrollAreaRecipe } from './scroll-area.recipe';
import type {
  ScrollAreaContentProps,
  ScrollAreaCornerProps,
  ScrollAreaRootProps,
  ScrollAreaRootProviderProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
} from './scroll-area.types';
export const ScrollAreaRoot = forwardRef<HTMLDivElement, ScrollAreaRootProps>(
  function ScrollAreaRoot({ className, size, variant, ...p }, r) {
    const s = scrollAreaRecipe({ size, variant });
    return (
      <ScrollAreaStyleProvider value={s}>
        <BaseScrollAreaRoot {...p} ref={r} className={mergeClassNames(s.root, className)} />
      </ScrollAreaStyleProvider>
    );
  },
);
ScrollAreaRoot.displayName = 'ScrollArea.Root';
export const ScrollAreaRootProvider = forwardRef<HTMLDivElement, ScrollAreaRootProviderProps>(
  function ScrollAreaRootProvider({ className, size, variant, ...p }, r) {
    const s = scrollAreaRecipe({ size, variant });
    return (
      <ScrollAreaStyleProvider value={s}>
        <BaseScrollAreaRootProvider {...p} ref={r} className={mergeClassNames(s.root, className)} />
      </ScrollAreaStyleProvider>
    );
  },
);
ScrollAreaRootProvider.displayName = 'ScrollArea.RootProvider';
export const ScrollAreaViewport = forwardRef<HTMLDivElement, ScrollAreaViewportProps>(
  function ScrollAreaViewport({ className, ...p }, r) {
    const s = useScrollAreaStyles();
    return (
      <BaseScrollAreaViewport {...p} ref={r} className={mergeClassNames(s.viewport, className)} />
    );
  },
);
ScrollAreaViewport.displayName = 'ScrollArea.Viewport';
export const ScrollAreaContent = forwardRef<HTMLDivElement, ScrollAreaContentProps>(
  function ScrollAreaContent({ className, ...p }, r) {
    const s = useScrollAreaStyles();
    return (
      <BaseScrollAreaContent {...p} ref={r} className={mergeClassNames(s.content, className)} />
    );
  },
);
ScrollAreaContent.displayName = 'ScrollArea.Content';
export const ScrollAreaScrollbar = forwardRef<HTMLDivElement, ScrollAreaScrollbarProps>(
  function ScrollAreaScrollbar({ className, ...p }, r) {
    const s = useScrollAreaStyles();
    return (
      <BaseScrollAreaScrollbar {...p} ref={r} className={mergeClassNames(s.scrollbar, className)} />
    );
  },
);
ScrollAreaScrollbar.displayName = 'ScrollArea.Scrollbar';
export const ScrollAreaThumb = forwardRef<HTMLDivElement, ScrollAreaThumbProps>(
  function ScrollAreaThumb({ className, ...p }, r) {
    const s = useScrollAreaStyles();
    return <BaseScrollAreaThumb {...p} ref={r} className={mergeClassNames(s.thumb, className)} />;
  },
);
ScrollAreaThumb.displayName = 'ScrollArea.Thumb';
export const ScrollAreaCorner = forwardRef<HTMLDivElement, ScrollAreaCornerProps>(
  function ScrollAreaCorner({ className, ...p }, r) {
    const s = useScrollAreaStyles();
    return <BaseScrollAreaCorner {...p} ref={r} className={mergeClassNames(s.corner, className)} />;
  },
);
ScrollAreaCorner.displayName = 'ScrollArea.Corner';
export const ScrollAreaContext = BaseScrollAreaContext;
export const ScrollArea = {
  Context: ScrollAreaContext,
  Content: ScrollAreaContent,
  Corner: ScrollAreaCorner,
  Root: ScrollAreaRoot,
  RootProvider: ScrollAreaRootProvider,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Viewport: ScrollAreaViewport,
} as const;
