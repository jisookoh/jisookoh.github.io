'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ColorPicker, parseColor, useColorPicker } from '@repo/ui/color-picker';
import { CheckIcon, PipetteIcon } from '@repo/ui/icons';
import styles from '../../styles/color-picker';
const swatches = ['red', 'blue', 'green', 'orange'];
export const RootProvider = () => {
  const colorPicker = useColorPicker({ defaultValue: parseColor('#eb5e41') });
  return (
    <div className="stack">
      <output>색상: {colorPicker.valueAsString}</output>

      <ColorPicker.RootProvider value={colorPicker}>
        <ColorPicker.Label>색상</ColorPicker.Label>
        <ColorPicker.Control>
          <ColorPicker.ChannelInput channel="hex" />
          <ColorPicker.ChannelInput channel="alpha" />
          <ColorPicker.Trigger>
            <div className={styles.Swatch}>
              <ColorPicker.TransparencyGrid />
              <ColorPicker.ValueSwatch />
            </div>
          </ColorPicker.Trigger>
        </ColorPicker.Control>
        <ColorPicker.Positioner>
          <ColorPicker.Content>
            <ColorPicker.Area>
              <ColorPicker.AreaBackground />
              <ColorPicker.AreaThumb />
            </ColorPicker.Area>
            <div className={styles.SliderGroup}>
              <ColorPicker.EyeDropperTrigger>
                <PipetteIcon />
              </ColorPicker.EyeDropperTrigger>
              <div className={styles.ChannelSliders}>
                <ColorPicker.ChannelSlider channel="hue">
                  <ColorPicker.ChannelSliderTrack />
                  <ColorPicker.ChannelSliderThumb />
                </ColorPicker.ChannelSlider>
                <ColorPicker.ChannelSlider channel="alpha">
                  <ColorPicker.TransparencyGrid />
                  <ColorPicker.ChannelSliderTrack />
                  <ColorPicker.ChannelSliderThumb />
                </ColorPicker.ChannelSlider>
              </div>
            </div>
            <ColorPicker.SwatchGroup>
              {swatches.map((color) => (
                <ColorPicker.SwatchTrigger
                  key={color}
                  value={color}
                >
                  <ColorPicker.Swatch value={color}>
                    <ColorPicker.SwatchIndicator>
                      <CheckIcon />
                    </ColorPicker.SwatchIndicator>
                  </ColorPicker.Swatch>
                </ColorPicker.SwatchTrigger>
              ))}
            </ColorPicker.SwatchGroup>
            <ColorPicker.View format="rgba">
              <div className={styles.ChannelInputGroup}>
                <ColorPicker.ChannelInput channel="hex" />
                <ColorPicker.ChannelInput channel="alpha" />
              </div>
            </ColorPicker.View>
            <ColorPicker.View format="hsla">
              <div className={styles.ChannelInputGroup}>
                <ColorPicker.ChannelInput channel="hue" />
                <ColorPicker.ChannelInput channel="saturation" />
                <ColorPicker.ChannelInput channel="lightness" />
              </div>
            </ColorPicker.View>
          </ColorPicker.Content>
        </ColorPicker.Positioner>
        <ColorPicker.HiddenInput />
      </ColorPicker.RootProvider>
    </div>
  );
};
