'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import { Slider } from '@repo/ui/slider';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'solid',
  orientation = 'horizontal',
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  readOnly = false,
  label = '볼륨',
}: ExampleOptions = {}) {
  return (
    <Slider.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'solid'}
      orientation={orientation}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      readOnly={readOnly}
      defaultValue={[Math.min(max, Math.max(min, 40))]}
    >
      <div className={css({ display: 'flex', justifyContent: 'space-between', gap: '4' })}>
        <Slider.Label>{label}</Slider.Label>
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
}
