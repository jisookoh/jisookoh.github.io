'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Splitter, useSplitter } from '@repo/ui/splitter';
export const RootProvider = () => {
  const splitter = useSplitter({
    defaultSize: [50, 50],
    panels: [{ id: 'a' }, { id: 'b' }],
  });
  return (
    <div className="stack">
      <output>현재 크기: {JSON.stringify(splitter.getSizes())}</output>

      <Splitter.RootProvider value={splitter}>
        <Splitter.Panel id="a">
          A
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="a:b" aria-label="크기 조절">
          <Splitter.ResizeTriggerIndicator />
        </Splitter.ResizeTrigger>
        <Splitter.Panel id="b">
          B
        </Splitter.Panel>
      </Splitter.RootProvider>
    </div>
  );
};
