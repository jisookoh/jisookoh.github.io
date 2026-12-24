'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ColorPicker, parseColor } from '@repo/ui/color-picker';
import { PipetteIcon } from '@repo/ui/icons';
import { useForm } from 'react-hook-form';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import button from '../../styles/button';
import styles from '../../styles/color-picker';
interface FieldValues {
  color: string;
}
export const FormUsage = () => {
  const { register, handleSubmit } = useForm<FieldValues>();
  const onSubmit = (data: FieldValues) => {
    showInteractionResult('Color Picker form', `제출한 색상: ${data.color || '없음'}`);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <ColorPicker.Root inline defaultValue={parseColor('#eb5e41')}>
        <ColorPicker.HiddenInput {...register('color')} />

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

        <button className={button.Root} type="submit" data-variant="solid">
          제출
        </button>
      </ColorPicker.Root>
    </form>
  );
};
