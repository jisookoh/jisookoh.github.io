'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Slider } from '@repo/ui/slider';
export const MinMax = () => {
  return (
    <Slider.Root min={-10} max={10} defaultValue={[5]}>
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
  );
};
