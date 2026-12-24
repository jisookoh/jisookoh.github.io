'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { AngleSlider } from '@repo/ui/angle-slider';
import { useState } from 'react';
export const Controlled = () => {
  const [value, setValue] = useState(45);
  return (
    <AngleSlider.Root
      value={value}
      onValueChange={(e) => setValue(e.value)}
    >
      <AngleSlider.Label>회전</AngleSlider.Label>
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
};
