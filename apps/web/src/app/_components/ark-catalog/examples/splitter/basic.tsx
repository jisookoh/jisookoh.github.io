'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Splitter } from '@repo/ui/splitter';
import type { ExampleOptions } from '../../options';

export function Basic({
  density = 'md',
  variant = 'outline',
  orientation = 'horizontal',
}: ExampleOptions = {}) {
  return (
    <Splitter.Root
      density={density}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      orientation={orientation}
      panels={[{ id: 'a' }, { id: 'b' }]}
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
    </Splitter.Root>
  );
}
