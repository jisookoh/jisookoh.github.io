'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { AngleSlider } from '@repo/ui/angle-slider';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  step = 1,
  disabled = false,
  readOnly = false,
  label = '각도',
}: ExampleOptions = {}) {
  return (
    <AngleSlider.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      step={step}
      disabled={disabled}
      readOnly={readOnly}
    >
      <AngleSlider.Label>{label}</AngleSlider.Label>
      <AngleSlider.Control>
        <AngleSlider.MarkerGroup>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((value) => (
            <AngleSlider.Marker key={value} value={value} />
          ))}
        </AngleSlider.MarkerGroup>
        <AngleSlider.Thumb />
      </AngleSlider.Control>
      <AngleSlider.ValueText />
      <AngleSlider.HiddenInput />
    </AngleSlider.Root>
  );
}
