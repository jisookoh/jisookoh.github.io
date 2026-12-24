'use client';

import { Callout } from '@repo/ui/callout';
import { Info } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  visual = 'outline',
  tone = 'info',
  label = '안내 메시지',
}: ExampleOptions = {}) {
  const calloutVisual = visual === 'solid' ? 'solid' : 'outline';
  const calloutTone =
    tone === 'success' || tone === 'warning' || tone === 'danger' ? tone : 'info';
  return (
    <Callout.Root size={size} visual={calloutVisual} tone={calloutTone}>
      <Callout.Icon>
        <Info aria-hidden />
      </Callout.Icon>
      <Callout.Title>{label}</Callout.Title>
      <Callout.Description>새 버전을 사용할 수 있습니다.</Callout.Description>
    </Callout.Root>
  );
}
