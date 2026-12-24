'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Splitter } from '@repo/ui/splitter';
import button from '../../styles/button';
export const Context = () => (
  <Splitter.Root panels={[{ id: 'a' }, { id: 'b' }]}>
    <Splitter.Context>
      {(splitter) => (
        <>
          <Splitter.Panel id="a">
            <button
              className={button.Root}
              type="button"
              onClick={() => splitter.resizePanel('a', 10)}
            >
              10%로 설정
            </button>
          </Splitter.Panel>
          <Splitter.ResizeTrigger id="a:b" aria-label="크기 조절">
            <Splitter.ResizeTriggerIndicator />
          </Splitter.ResizeTrigger>
          <Splitter.Panel id="b">
            <button
              className={button.Root}
              type="button"
              onClick={() => splitter.resizePanel('b', 10)}
            >
              10%로 설정
            </button>
          </Splitter.Panel>
        </>
      )}
    </Splitter.Context>
  </Splitter.Root>
);
