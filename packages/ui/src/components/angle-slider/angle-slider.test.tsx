import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { AngleSlider as PublicAngleSlider } from '@repo/ui';

import { AngleSlider, AngleSliderRoot, angleSliderRecipe } from './index';
import type { AngleSliderMarkerProps, AngleSliderRootProps } from './index';

const rootTypeExample: AngleSliderRootProps = {
  defaultValue: 45,
  name: 'rotation',
  step: 5,
};
const markerTypeExample: AngleSliderMarkerProps = { value: 90 };
void rootTypeExample;
void markerTypeExample;

interface AngleSliderFixtureProps extends Pick<
  AngleSliderRootProps,
  'defaultValue' | 'disabled' | 'invalid' | 'name' | 'onValueChange' | 'readOnly' | 'value'
> {
  form?: string;
}

function AngleSliderFixture({
  defaultValue = 45,
  disabled,
  form,
  invalid,
  name = 'rotation',
  onValueChange,
  readOnly,
  value,
}: AngleSliderFixtureProps) {
  return (
    <AngleSlider.Root
      aria-label="Rotation"
      defaultValue={defaultValue}
      disabled={disabled}
      invalid={invalid}
      name={name}
      onValueChange={onValueChange}
      readOnly={readOnly}
      value={value}
    >
      <AngleSlider.Label>Rotation angle</AngleSlider.Label>
      <AngleSlider.Control>
        <AngleSlider.MarkerGroup>
          <AngleSlider.Marker value={0} />
          <AngleSlider.Marker value={90} />
          <AngleSlider.Marker value={180} />
          <AngleSlider.Marker value={270} />
        </AngleSlider.MarkerGroup>
        <AngleSlider.Thumb />
      </AngleSlider.Control>
      <AngleSlider.ValueText />
      <AngleSlider.HiddenInput form={form} />
    </AngleSlider.Root>
  );
}

describe('AngleSlider', () => {
  it('is available from the package public API', () => {
    expect(PublicAngleSlider.Root).toBe(AngleSlider.Root);
  });

  it('renders slider aria and advances an uncontrolled value with arrow keys', async () => {
    const user = userEvent.setup();
    render(<AngleSliderFixture />);
    const thumb = screen.getByRole('slider', { name: 'Rotation angle' });

    expect(thumb.getAttribute('aria-valuenow')).toBe('45');
    thumb.focus();
    await user.keyboard('{ArrowRight}');

    expect(thumb.getAttribute('aria-valuenow')).toBe('46');
    expect(screen.getByText('46deg')).not.toBeNull();
  });

  it('supports Home/End and keeps a controlled value caller-owned', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<AngleSliderFixture onValueChange={onValueChange} value={90} />);
    const thumb = screen.getByRole('slider', { name: 'Rotation angle' });

    thumb.focus();
    await user.keyboard('{End}{Home}');

    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: expect.any(Number) }),
    );
    expect(thumb.getAttribute('aria-valuenow')).toBe('90');
  });

  it('maps pointer geometry into the same numeric value model', async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <AngleSliderFixture defaultValue={45} onValueChange={onValueChange} />,
    );
    const control = container.querySelector('[data-part="control"]');
    expect(control).not.toBeNull();
    if (!control) return;
    Object.defineProperty(control, 'getBoundingClientRect', {
      configurable: true,
      value: () =>
        ({
          bottom: 100,
          height: 100,
          left: 0,
          right: 100,
          top: 0,
          width: 100,
          x: 0,
          y: 0,
        }) as DOMRect,
    });

    fireEvent.pointerDown(control, {
      button: 0,
      clientX: 50,
      clientY: 0,
      pointerId: 1,
    });
    await act(async () => Promise.resolve());
    fireEvent.pointerMove(document, {
      clientX: 100,
      clientY: 50,
      pointerId: 1,
    });
    fireEvent.pointerUp(document, { pointerId: 1 });

    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: 0 }));
  });

  it('preserves hidden input name/form and state attributes', () => {
    const { container, rerender } = render(
      <>
        <form id="transform-form" data-testid="transform-form" />
        <AngleSliderFixture disabled form="transform-form" invalid name="rotation" />
      </>,
    );
    const form = screen.getByTestId('transform-form') as HTMLFormElement;
    let input = container.querySelector('input[name="rotation"]') as HTMLInputElement;
    let thumb = screen.getByRole('slider', { name: 'Rotation angle' });
    expect(input.form).toBe(form);
    expect(input.value).toBe('45');
    expect(thumb.hasAttribute('data-disabled')).toBe(true);
    expect(thumb.hasAttribute('data-invalid')).toBe(true);

    rerender(<AngleSliderFixture readOnly />);
    input = container.querySelector('input[name="rotation"]') as HTMLInputElement;
    thumb = screen.getByRole('slider', { name: 'Rotation angle' });
    expect(input.value).toBe('45');
    expect(thumb.hasAttribute('data-readonly')).toBe(true);
  });

  it('serializes the uncontrolled value through a native form', () => {
    render(
      <form data-testid="angle-form">
        <AngleSliderFixture defaultValue={135} />
      </form>,
    );
    const form = screen.getByTestId('angle-form') as HTMLFormElement;
    expect(new FormData(form).get('rotation')).toBe('135');
  });

  it('forwards refs, merges variants and guards compound styles', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = angleSliderRecipe({
      size: 'sm',
      variant: 'subtle',
    }).root;
    const { unmount } = render(
      <AngleSliderRoot ref={rootRef} className="consumer-class" size="sm" variant="subtle">
        <AngleSlider.Control>
          <AngleSlider.Thumb />
        </AngleSlider.Control>
      </AngleSliderRoot>,
    );
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    unmount();
    expect(() => render(<AngleSlider.Thumb />)).toThrow(
      'AngleSlider compound components must be used within AngleSlider.Root or AngleSlider.RootProvider.',
    );
  });

  it('renders and hydrates without random client state', async () => {
    const markup = renderToString(<AngleSliderFixture />);
    expect(markup).toContain('data-scope="angle-slider"');
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const errors: unknown[][] = [];
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, <AngleSliderFixture />);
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
