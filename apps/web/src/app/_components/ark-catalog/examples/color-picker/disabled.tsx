'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ColorPicker, parseColor } from '@repo/ui/color-picker';
import styles from '../../styles/color-picker';
export const Disabled = () => {
  return (
    <ColorPicker.Root disabled defaultValue={parseColor('#eb5e41')}>
      <ColorPicker.Label>색상</ColorPicker.Label>
      <ColorPicker.Control>
        <ColorPicker.ChannelInput channel="hex" />
        <ColorPicker.Trigger>
          <div className={styles.Swatch}>
            <ColorPicker.TransparencyGrid />
            <ColorPicker.ValueSwatch />
          </div>
        </ColorPicker.Trigger>
      </ColorPicker.Control>
      <ColorPicker.HiddenInput />
    </ColorPicker.Root>
  );
};
