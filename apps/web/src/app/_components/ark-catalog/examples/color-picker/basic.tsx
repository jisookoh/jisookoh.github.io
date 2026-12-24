'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import { ColorPicker, parseColor } from '@repo/ui/color-picker';
import { PipetteIcon } from '@repo/ui/icons';
import styles from '../../styles/color-picker';
import type { ExampleOptions } from '../../options';

const paletteSteps = [
  { label: '100', mix: (hex: string) => `color-mix(in srgb, ${hex} 18%, white)` },
  { label: '300', mix: (hex: string) => `color-mix(in srgb, ${hex} 50%, white)` },
  { label: '500', mix: (hex: string) => hex },
  { label: '700', mix: (hex: string) => `color-mix(in srgb, ${hex} 78%, black)` },
  { label: '900', mix: (hex: string) => `color-mix(in srgb, ${hex} 52%, black)` },
] as const;

export function Basic({
  size = 'md',
  variant = 'outline',
  disabled = false,
  readOnly = false,
  label = '색상',
}: ExampleOptions = {}) {
  return (
    <ColorPicker.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      disabled={disabled}
      readOnly={readOnly}
      defaultValue={parseColor('#65a30d')}
      className={css({ width: 'full', maxW: '[320px]' })}
    >
      <ColorPicker.Label>{label}</ColorPicker.Label>

      <ColorPicker.Control className={css({ flexWrap: 'nowrap', width: 'full' })}>
        <ColorPicker.ChannelInput
          channel="hex"
          className={css({ flex: '1', minW: '0', width: '[0]' })}
        />
        <ColorPicker.ChannelInput
          channel="alpha"
          className={css({ width: '[4.25rem]', flexShrink: '0' })}
        />
        <ColorPicker.Trigger aria-label="색상 선택기 열기">
          <div className={styles.Swatch}>
            <ColorPicker.TransparencyGrid />
            <ColorPicker.ValueSwatch />
          </div>
        </ColorPicker.Trigger>
      </ColorPicker.Control>

      <ColorPicker.Context>
        {(api) => {
          const hex = api.value.toString('hex');
          const cssValue = api.value.toString('rgba');
          return (
            <div
              className={css({
                display: 'grid',
                gap: '2',
                pt: '2',
                borderTop: '[1px solid var(--catalog-hairline, #e4e6ea)]',
                width: 'full',
              })}
            >
              <div
                className={css({
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: 'xs',
                })}
              >
                <span className={css({ fontWeight: 'semibold' })}>선택된 팔레트</span>
                <code className={css({ fontFamily: 'mono', fontSize: 'xs' })}>{hex}</code>
              </div>
              <div
                className={css({
                  display: 'grid',
                  gridTemplateColumns: '[repeat(5, minmax(0, 1fr))]',
                  gap: '1.5',
                })}
              >
                {paletteSteps.map((step) => (
                  <div
                    key={step.label}
                    className={css({ display: 'grid', gap: '1', justifyItems: 'center' })}
                  >
                    <span
                      aria-label={`${step.label} 색상`}
                      style={{
                        backgroundColor: step.label === '500' ? cssValue : step.mix(hex),
                      }}
                      className={css({
                        width: 'full',
                        height: '8',
                        borderRadius: 'md',
                        border: '[1px solid rgba(0, 0, 0, 0.08)]',
                      })}
                    />
                    <span className={css({ fontSize: '[10px]', opacity: '0.7' })}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        }}
      </ColorPicker.Context>

      <ColorPicker.Positioner>
        <ColorPicker.Content>
          <ColorPicker.Area>
            <ColorPicker.AreaBackground />
            <ColorPicker.AreaThumb />
          </ColorPicker.Area>
          <div className={styles.SliderGroup}>
            <ColorPicker.EyeDropperTrigger aria-label="스포이드">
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
      <ColorPicker.HiddenInput />
    </ColorPicker.Root>
  );
}
