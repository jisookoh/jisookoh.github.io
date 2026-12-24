'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Splitter, createSplitterRegistry } from '@repo/ui/splitter';
import { useState } from 'react';
export const Nested = () => {
  const [registry] = useState(() => createSplitterRegistry());
  return (
    <Splitter.Root
      orientation="horizontal"
      panels={[{ id: 'left' }, { id: 'center' }, { id: 'right' }]}
      registry={registry}
    >
      <Splitter.Panel id="left">
        왼쪽
      </Splitter.Panel>
      <Splitter.ResizeTrigger
        id="left:center"
        aria-label="크기 조절"
      >
        <Splitter.ResizeTriggerIndicator />
      </Splitter.ResizeTrigger>
      <Splitter.Panel id="center">
        <Splitter.Root
          orientation="vertical"
          panels={[{ id: 'top' }, { id: 'bottom' }]}
          registry={registry}
        >
          <Splitter.Panel id="top">
            위
          </Splitter.Panel>
          <Splitter.ResizeTrigger
            id="top:bottom"
            aria-label="크기 조절"
          >
            <Splitter.ResizeTriggerIndicator />
          </Splitter.ResizeTrigger>
          <Splitter.Panel id="bottom">
            아래
          </Splitter.Panel>
        </Splitter.Root>
      </Splitter.Panel>
      <Splitter.ResizeTrigger
        id="center:right"
        aria-label="크기 조절"
      >
        <Splitter.ResizeTriggerIndicator />
      </Splitter.ResizeTrigger>
      <Splitter.Panel id="right">
        오른쪽
      </Splitter.Panel>
    </Splitter.Root>
  );
};
