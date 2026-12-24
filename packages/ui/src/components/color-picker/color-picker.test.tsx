import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import type { RefObject } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { ColorPicker as PublicColorPicker } from '@repo/ui';

import { Check } from '../../icons';
import { ColorPicker, ColorPickerRoot, colorPickerRecipe, parseColor } from './index';
import type { Color, ColorPickerRootProps } from './index';

async function waitForDismissableLayer() {
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

interface FixtureProps extends Pick<
  ColorPickerRootProps,
  'defaultOpen' | 'disabled' | 'invalid' | 'name' | 'onValueChange' | 'readOnly' | 'value'
> {
  defaultValue?: Color;
  portalContainer?: RefObject<HTMLElement | null>;
}

function Fixture({
  defaultOpen,
  defaultValue = parseColor('hsla(225, 100%, 60%, 1)'),
  disabled,
  invalid,
  name,
  onValueChange,
  portalContainer,
  readOnly,
  value,
}: FixtureProps) {
  const popup = (
    <ColorPicker.Positioner data-testid="color-positioner">
      <ColorPicker.Content>
        <ColorPicker.Area xChannel="saturation" yChannel="lightness" aria-label="Color area">
          <ColorPicker.AreaBackground />
          <ColorPicker.AreaThumb />
        </ColorPicker.Area>
        <ColorPicker.ChannelSlider channel="hue">
          <ColorPicker.ChannelSliderLabel>Hue</ColorPicker.ChannelSliderLabel>
          <ColorPicker.ChannelSliderTrack>
            <ColorPicker.ChannelSliderThumb />
          </ColorPicker.ChannelSliderTrack>
        </ColorPicker.ChannelSlider>
        <ColorPicker.View format="rgba">
          <ColorPicker.ChannelInput channel="hex" aria-label="Hex color" />
        </ColorPicker.View>
        <ColorPicker.SwatchGroup>
          <ColorPicker.SwatchTrigger value="#ff0000" aria-label="Red">
            <ColorPicker.Swatch value="#ff0000">
              <ColorPicker.SwatchIndicator>
                <Check aria-hidden />
              </ColorPicker.SwatchIndicator>
            </ColorPicker.Swatch>
          </ColorPicker.SwatchTrigger>
        </ColorPicker.SwatchGroup>
      </ColorPicker.Content>
    </ColorPicker.Positioner>
  );
  return (
    <ColorPicker.Root
      defaultOpen={defaultOpen}
      defaultValue={defaultValue}
      disabled={disabled}
      invalid={invalid}
      name={name}
      onValueChange={onValueChange}
      positioning={{ placement: 'bottom-start' }}
      readOnly={readOnly}
      value={value}
    >
      <ColorPicker.Label>Brand color</ColorPicker.Label>
      <ColorPicker.Control>
        <ColorPicker.Trigger>
          <ColorPicker.ValueSwatch />
          <ColorPicker.ValueText format="hex" />
        </ColorPicker.Trigger>
      </ColorPicker.Control>
      {portalContainer ? (
        <ColorPicker.Portal container={portalContainer}>{popup}</ColorPicker.Portal>
      ) : (
        popup
      )}
      <ColorPicker.HiddenInput />
    </ColorPicker.Root>
  );
}

describe('ColorPicker', () => {
  it('opens with keyboard, updates by swatch and preserves ARIA state', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: /Brand color/ });
    trigger.focus();
    await user.keyboard('{Enter}');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    await user.click(screen.getByRole('button', { name: 'Red' }));
    expect(trigger.textContent?.toLowerCase()).toContain('#ff0000');
  });

  it('supports keyboard changes on color channels', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Fixture defaultOpen onValueChange={onValueChange} />);
    const hueThumb = screen.getByRole('slider', { name: 'hue' });
    const initialValue = hueThumb.getAttribute('aria-valuenow');
    hueThumb.focus();
    await user.keyboard('{ArrowRight}');
    await waitFor(() => expect(onValueChange).toHaveBeenCalled());
    expect(hueThumb.getAttribute('aria-valuenow')).not.toBe(initialValue);
    expect(
      screen
        .getByRole('slider', { name: /saturation and lightness/ })
        .getAttribute('aria-roledescription'),
    ).toBe('2d slider');
  });

  it('keeps controlled color values caller-owned while emitting callbacks', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const controlled = parseColor('hsla(225, 100%, 60%, 1)');
    render(<Fixture defaultOpen value={controlled} onValueChange={onValueChange} />);
    await user.click(screen.getByRole('button', { name: 'Red' }));
    expect(onValueChange).toHaveBeenCalled();
    expect(
      screen.getByRole('button', { name: /Brand color/ }).textContent?.toLowerCase(),
    ).toContain('#3366ff');
  });

  it('closes on Escape, restores focus and dismisses outside', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Fixture />
        <button type="button">Outside</button>
      </>,
    );
    const trigger = screen.getByRole('button', { name: /Brand color/ });
    await user.click(trigger);
    await waitForDismissableLayer();
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(document.activeElement).toBe(trigger);
    });
    await user.click(trigger);
    await waitForDismissableLayer();
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }));
    fireEvent.focusIn(screen.getByRole('button', { name: 'Outside' }));
    await waitFor(() => expect(trigger.getAttribute('aria-expanded')).toBe('false'));
  });

  it('preserves hidden input form data and disabled, invalid and readonly state', () => {
    const { rerender } = render(
      <form data-testid="form">
        <Fixture name="brandColor" invalid />
      </form>,
    );
    const form = screen.getByTestId('form') as HTMLFormElement;
    expect(new FormData(form).get('brandColor')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Brand color/ }).hasAttribute('data-invalid')).toBe(
      true,
    );
    rerender(<Fixture disabled />);
    expect(
      (screen.getByRole('button', { name: /Brand color/ }) as HTMLButtonElement).disabled,
    ).toBe(true);
    rerender(<Fixture readOnly />);
    expect(screen.getByRole('button', { name: /Brand color/ }).hasAttribute('data-readonly')).toBe(
      true,
    );
  });

  it('supports custom portal containers, refs, static variants and public imports', async () => {
    const portal = document.createElement('div');
    document.body.append(portal);
    const ref = createRef<HTMLDivElement>();
    render(
      <ColorPickerRoot ref={ref} defaultOpen size="sm" variant="subtle" className="consumer">
        <ColorPicker.Label>Brand color</ColorPicker.Label>
        <ColorPicker.Trigger>Open</ColorPicker.Trigger>
        <ColorPicker.Portal container={{ current: portal }}>
          <ColorPicker.Positioner data-testid="custom-color">
            <ColorPicker.Content />
          </ColorPicker.Positioner>
        </ColorPicker.Portal>
      </ColorPickerRoot>,
    );
    await waitFor(() => expect(portal.contains(screen.getByTestId('custom-color'))).toBe(true));
    expect(ref.current?.className).toContain(
      colorPickerRecipe({ size: 'sm', variant: 'subtle' }).root,
    );
    expect(ref.current?.className).toContain('consumer');
    expect(PublicColorPicker.Root).toBe(ColorPicker.Root);
    portal.remove();
  });

  it('guards styled context and hydrates deterministic colors', async () => {
    expect(() => render(<ColorPicker.Trigger />)).toThrow(
      'ColorPicker compound components must be used within ColorPicker.Root or ColorPicker.RootProvider.',
    );
    const markup = renderToString(<Fixture />);
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const errors: unknown[][] = [];
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, <Fixture />);
    await act(async () => Promise.resolve());
    expect(
      errors.some((args) =>
        args.some(
          (value) => typeof value === 'string' && value.toLowerCase().includes('hydration'),
        ),
      ),
    ).toBe(false);
    await act(async () => root.unmount());
    consoleError.mockRestore();
    container.remove();
  });
});
