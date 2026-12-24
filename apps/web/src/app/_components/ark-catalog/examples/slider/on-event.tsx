'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Slider } from '@repo/ui/slider';
import { useState } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const OnEvent = () => {
  const [changingValue, setChangingValue] = useState<number[]>([0]);
  const [committedValue, setCommittedValue] = useState<number[]>([0]);
  return (
    <div className="stack">
      <Slider.Root
        onValueChange={(details) => setChangingValue(details.value)}
        onValueChangeEnd={(details) => {
          setCommittedValue(details.value);
          showInteractionResult('Slider', `변경 완료: ${details.value.join(', ')}`);
        }}
      >
        <div
          className={css({
            display: '[flex]',
            justifyContent: '[space-between]',
          } as SystemStyleObject)}
        >
          <Slider.Label>음량</Slider.Label>
          <Slider.ValueText />
        </div>
        <Slider.Control>
          <Slider.Track>
            <Slider.Range />
          </Slider.Track>
          <Slider.Thumb index={0}>
            <Slider.HiddenInput />
          </Slider.Thumb>
        </Slider.Control>
      </Slider.Root>
      <output>
        변경 중: {changingValue.join(', ')} · 변경 완료: {committedValue.join(', ')}
      </output>
    </div>
  );
};
