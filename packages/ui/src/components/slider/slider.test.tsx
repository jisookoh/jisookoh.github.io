import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Slider as PublicSlider } from '@repo/ui';

import { Slider, SliderRoot, sliderRecipe } from './index';
import type { SliderRootProps, SliderThumbProps } from './index';

const rootTypeExample: SliderRootProps = {
  defaultValue: [20, 80],
  name: 'amount',
  thumbCollisionBehavior: 'push',
};
const thumbTypeExample: SliderThumbProps = { index: 0, name: 'minimum' };
void rootTypeExample;
void thumbTypeExample;

interface SliderFixtureProps extends Pick<
  SliderRootProps,
  | 'defaultValue'
  | 'disabled'
  | 'form'
  | 'invalid'
  | 'name'
  | 'onValueChange'
  | 'orientation'
  | 'readOnly'
  | 'value'
> {
  thumbCount?: number;
}

function SliderFixture({
  defaultValue = [25],
  disabled,
  form,
  invalid,
  name = 'amount',
  onValueChange,
  orientation,
  readOnly,
  thumbCount = 1,
  value,
}: SliderFixtureProps) {
  return (
    <Slider.Root
      aria-label={thumbCount === 1 ? ['Amount'] : ['Minimum amount', 'Maximum amount']}
      defaultValue={defaultValue}
      disabled={disabled}
      form={form}
      invalid={invalid}
      name={name}
      onValueChange={onValueChange}
      orientation={orientation}
      readOnly={readOnly}
      value={value}
    >
      <Slider.Label>Amount range</Slider.Label>
      <Slider.ValueText />
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        {Array.from({ length: thumbCount }, (_, index) => (
          <Slider.Thumb key={index} index={index}>
            <Slider.HiddenInput />
          </Slider.Thumb>
        ))}
      </Slider.Control>
      <Slider.MarkerGroup>
        <Slider.Marker value={0}>0</Slider.Marker>
        <Slider.Marker value={50}>50</Slider.Marker>
        <Slider.Marker value={100}>100</Slider.Marker>
      </Slider.MarkerGroup>
    </Slider.Root>
  );
}

describe('Slider', () => {
  it('is available from the package public API', () => {
    expect(PublicSlider.Root).toBe(Slider.Root);
  });

  it('renders accessible thumbs and supports Arrow, Page, Home and End keys', async () => {
    const user = userEvent.setup();
    render(<SliderFixture />);
    const thumb = screen.getByRole('slider', { hidden: true });

    expect(thumb.getAttribute('aria-valuenow')).toBe('25');
    thumb.focus();
    await user.keyboard('{ArrowRight}');
    expect(thumb.getAttribute('aria-valuenow')).toBe('26');
    await user.keyboard('{PageUp}');
    expect(Number(thumb.getAttribute('aria-valuenow'))).toBeGreaterThan(26);
    await user.keyboard('{End}');
    expect(thumb.getAttribute('aria-valuenow')).toBe('100');
    await user.keyboard('{Home}');
    expect(thumb.getAttribute('aria-valuenow')).toBe('0');
  });

  it('keeps a multi-thumb controlled value caller-owned', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<SliderFixture onValueChange={onValueChange} thumbCount={2} value={[20, 80]} />);
    const thumbs = screen.getAllByRole('slider', { hidden: true });
    const firstThumb = thumbs.at(0);
    expect(firstThumb).toBeDefined();
    if (!firstThumb) return;
    firstThumb.focus();
    await user.keyboard('{ArrowRight}');

    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: [21, 80] }));
    expect(firstThumb.getAttribute('aria-valuenow')).toBe('20');
  });

  it('maps pointer geometry into the same numeric value model', async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <SliderFixture defaultValue={[25]} onValueChange={onValueChange} />,
    );
    const control = container.querySelector('[data-part="control"]');
    expect(control).not.toBeNull();
    if (!control) return;
    Object.defineProperties(control, {
      getBoundingClientRect: {
        configurable: true,
        value: () =>
          ({
            bottom: 20,
            height: 20,
            left: 0,
            right: 100,
            top: 0,
            width: 100,
            x: 0,
            y: 0,
          }) as DOMRect,
      },
      setPointerCapture: { configurable: true, value: () => undefined },
    });

    fireEvent.pointerDown(control, {
      button: 0,
      clientX: 25,
      clientY: 10,
      pointerId: 1,
    });
    await act(async () => Promise.resolve());
    await act(async () => {
      fireEvent.pointerMove(document, {
        clientX: 75,
        clientY: 10,
        pointerId: 1,
      });
      await Promise.resolve();
    });
    fireEvent.pointerUp(document, { pointerId: 1 });

    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: [75] }));
  });

  it('submits every thumb value through native hidden inputs', () => {
    render(
      <form id="amount-form" data-testid="amount-form">
        <SliderFixture defaultValue={[20, 80]} form="amount-form" name="amount" thumbCount={2} />
      </form>,
    );
    const form = screen.getByTestId('amount-form') as HTMLFormElement;
    expect(new FormData(form).getAll('amount[]')).toEqual(['20', '80']);
  });

  it('propagates disabled, invalid and readonly state', () => {
    const { container, rerender } = render(<SliderFixture disabled invalid />);
    let thumb = screen.getByRole('slider', { hidden: true });
    let input = container.querySelector('input[name="amount"]') as HTMLInputElement;
    expect(thumb.getAttribute('aria-disabled')).toBe('true');
    expect(container.querySelector('[data-part="root"]')?.hasAttribute('data-invalid')).toBe(true);
    expect(input.value).toBe('25');

    rerender(<SliderFixture readOnly />);
    thumb = screen.getByRole('slider', { hidden: true });
    input = container.querySelector('input[name="amount"]') as HTMLInputElement;
    expect(container.querySelector('[data-part="root"]')?.hasAttribute('data-readonly')).toBe(true);
    expect(thumb.getAttribute('tabindex')).toBe('0');
    expect(input.value).toBe('25');
  });

  it('forwards refs, applies orientation and static recipe variants', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = sliderRecipe({
      size: 'lg',
      variant: 'subtle',
    }).root;
    const { container, unmount } = render(
      <SliderRoot
        ref={rootRef}
        className="consumer-class"
        defaultValue={[30]}
        orientation="vertical"
        size="lg"
        variant="subtle"
      >
        <Slider.Control>
          <Slider.Track>
            <Slider.Range />
          </Slider.Track>
          <Slider.Thumb index={0}>
            <Slider.HiddenInput />
          </Slider.Thumb>
        </Slider.Control>
      </SliderRoot>,
    );
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    expect(container.querySelector('[data-part="control"]')?.getAttribute('data-orientation')).toBe(
      'vertical',
    );
    unmount();
    expect(() => render(<Slider.Track />)).toThrow(
      'Slider compound components must be used within Slider.Root or Slider.RootProvider.',
    );
  });

  it('renders and hydrates deterministic multi-thumb state', async () => {
    const element = <SliderFixture defaultValue={[20, 80]} thumbCount={2} />;
    const markup = renderToString(element);
    expect(markup).toContain('data-scope="slider"');
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const errors: unknown[][] = [];
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, element);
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
