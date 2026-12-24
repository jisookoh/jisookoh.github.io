'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ColorPicker, parseColor } from '@repo/ui/color-picker';
import { Dialog } from '@repo/ui/dialog';
import { Portal } from '@ark-ui/react/portal';
import { PipetteIcon, XIcon } from '@repo/ui/icons';
import dialog from '../../styles/dialog';
import styles from '../../styles/color-picker';
export const InsideDialog = () => (
  <Dialog.Root>
    <Dialog.Trigger>대화상자 열기</Dialog.Trigger>
    <Portal>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.CloseTrigger>
            <XIcon />
          </Dialog.CloseTrigger>
          <Dialog.Title>색상 선택</Dialog.Title>
          <Dialog.Description>
            팝오버를 대화상자 위에 표시하려면 포털을 사용하세요.
          </Dialog.Description>
          <div className={dialog.Body}>
            <ColorPicker.Root
              defaultValue={parseColor('#eb5e41')}
              lazyMount
              unmountOnExit
            >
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

              <Portal>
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
                  </ColorPicker.Content>
                </ColorPicker.Positioner>
              </Portal>
              <ColorPicker.HiddenInput />
            </ColorPicker.Root>
          </div>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);
