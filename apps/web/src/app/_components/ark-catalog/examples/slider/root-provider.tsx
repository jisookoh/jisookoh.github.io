'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Slider, useSlider } from '@repo/ui/slider';
import button from '../../styles/button';
export const RootProvider = () => {
  const slider = useSlider();
  return (
    <>
      <button className={button.Root} onClick={() => slider.focus()}>
        초점 이동
      </button>

      <Slider.RootProvider value={slider}>
        <Slider.Label>음량</Slider.Label>
        <Slider.ValueText />
        <Slider.Control>
          <Slider.Track>
            <Slider.Range />
          </Slider.Track>
          <Slider.Thumb index={0}>
            <Slider.HiddenInput />
          </Slider.Thumb>
        </Slider.Control>
      </Slider.RootProvider>
    </>
  );
};
