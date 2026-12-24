'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ColorPicker, parseColor } from '@repo/ui/color-picker';
import { Field } from '@repo/ui/field';
import styles from '../../styles/color-picker';
export const WithField = () => (
  <Field.Root>
    <ColorPicker.Root defaultValue={parseColor('#eb5e41')}>
      <ColorPicker.Label>레이블</ColorPicker.Label>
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
        <ColorPicker.Content />
      </ColorPicker.Positioner>
      <ColorPicker.HiddenInput />
    </ColorPicker.Root>
    <Field.HelperText>추가 안내</Field.HelperText>
    <Field.ErrorText>입력값을 확인해 주세요.</Field.ErrorText>
  </Field.Root>
);
