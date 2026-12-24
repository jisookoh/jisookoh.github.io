'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Splitter, useSplitter } from '@repo/ui/splitter';
import { useLayoutEffect, useRef, useState } from 'react';
export const DynamicCollapsible = () => {
  const [rootSize, setRootSize] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const handleResize = () => setRootSize(element.offsetWidth);
    handleResize();
    const observer = new ResizeObserver(handleResize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const isBelowMd = rootSize != null && rootSize < 600;
  const splitter = useSplitter({
    panels: [
      { id: 'a', collapsible: isBelowMd, collapsedSize: 5, minSize: 20, maxSize: 40 },
      { id: 'b' },
    ],
    defaultSize: [25, 75],
  });
  const { collapsePanel, expandPanel } = splitter;
  const previousBreakpoint = useRef<boolean | null>(null);
  useLayoutEffect(() => {
    if (rootSize === null || previousBreakpoint.current === isBelowMd) return;
    previousBreakpoint.current = isBelowMd;
    if (isBelowMd) collapsePanel('a');
    else expandPanel('a');
  }, [collapsePanel, expandPanel, isBelowMd, rootSize]);
  return (
    <Splitter.RootProvider value={splitter} ref={ref}>
      <Splitter.Panel id="a">
        A
      </Splitter.Panel>
      <Splitter.ResizeTrigger id="a:b" aria-label="패널 크기 조절">
        <Splitter.ResizeTriggerIndicator />
      </Splitter.ResizeTrigger>
      <Splitter.Panel id="b">
        B
      </Splitter.Panel>
    </Splitter.RootProvider>
  );
};
