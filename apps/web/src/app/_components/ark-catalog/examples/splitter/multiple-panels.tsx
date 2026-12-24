'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Splitter } from '@repo/ui/splitter';
export const MultiplePanels = () => (
  <Splitter.Root
    panels={[
      { id: 'a', minSize: 20 },
      { id: 'b', minSize: 40 },
      { id: 'c', minSize: 20 },
    ]}
    defaultSize={[20, 60, 20]}
  >
    <Splitter.Panel id="a">
      A
    </Splitter.Panel>
    <Splitter.ResizeTrigger id="a:b" aria-label="크기 조절">
      <Splitter.ResizeTriggerIndicator />
    </Splitter.ResizeTrigger>
    <Splitter.Panel id="b">
      B
    </Splitter.Panel>
    <Splitter.ResizeTrigger id="b:c" aria-label="크기 조절">
      <Splitter.ResizeTriggerIndicator />
    </Splitter.ResizeTrigger>
    <Splitter.Panel id="c">
      C
    </Splitter.Panel>
  </Splitter.Root>
);
