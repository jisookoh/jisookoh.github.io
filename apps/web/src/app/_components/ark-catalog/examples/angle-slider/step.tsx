'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { AngleSlider } from '@repo/ui/angle-slider';
export const Step = () => {
  return (
    <AngleSlider.Root step={15}>
      <AngleSlider.Label>15도 단위</AngleSlider.Label>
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
