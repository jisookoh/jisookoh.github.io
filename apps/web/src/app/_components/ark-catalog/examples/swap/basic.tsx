'use client';

import { Button } from '@repo/ui/button';
import { Swap } from '@repo/ui/swap';
import { useState } from 'react';
import type { ExampleOptions } from '../../options';

export function Basic({ size = 'md' }: ExampleOptions = {}) {
  const [on, setOn] = useState(false);
  return (
    <Button size={size} onClick={() => setOn(!on)}>
      <Swap.Root size={size} swap={on}>
        <Swap.Indicator type="off">재생</Swap.Indicator>
        <Swap.Indicator type="on">일시 정지</Swap.Indicator>
      </Swap.Root>
    </Button>
  );
}
