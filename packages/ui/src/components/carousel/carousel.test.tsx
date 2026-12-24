import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Carousel as PublicCarousel } from '@repo/ui';

import { ChevronLeft, ChevronRight, Circle, Pause, Play } from '../../icons';
import { Carousel, CarouselRoot, carouselRecipe } from './index';
import type { CarouselRootProps } from './index';

const typeExample: CarouselRootProps = {
  page: 0,
  slideCount: 3,
  size: 'sm',
};
void typeExample;

interface FixtureProps {
  autoplay?: boolean;
  defaultPage?: number;
  onPageChange?: CarouselRootProps['onPageChange'];
  page?: number;
}

function createRect(left: number, width = 320, height = 180): DOMRect {
  return {
    bottom: height,
    height,
    left,
    right: left + width,
    top: 0,
    width,
    x: left,
    y: 0,
    toJSON: () => ({}),
  };
}

function prepareCarouselGeometry(node: HTMLDivElement | null) {
  if (!node) return;
  Object.defineProperties(node, {
    offsetHeight: { configurable: true, value: 180 },
    offsetWidth: { configurable: true, value: 320 },
    scrollHeight: { configurable: true, value: 180 },
    scrollWidth: { configurable: true, value: 960 },
  });
  node.getBoundingClientRect = () => createRect(0);
  Array.from(node.children).forEach((child, index) => {
    child.getBoundingClientRect = () => createRect(index * 320);
  });
}

function Fixture({ autoplay, defaultPage, onPageChange, page }: FixtureProps = {}) {
  return (
    <Carousel.Root
      aria-label="Wallet announcements"
      autoplay={autoplay}
      defaultPage={defaultPage}
      onPageChange={onPageChange}
      page={page}
      slideCount={3}
    >
      <Carousel.ItemGroup ref={prepareCarouselGeometry}>
        {['Security notice', 'New network', 'Settlement report'].map((label, index) => (
          <Carousel.Item key={label} index={index}>
            {label}
          </Carousel.Item>
        ))}
      </Carousel.ItemGroup>
      <Carousel.Control>
        <Carousel.PrevTrigger aria-label="Previous">
          <ChevronLeft aria-hidden />
        </Carousel.PrevTrigger>
        <Carousel.IndicatorGroup>
          {[0, 1, 2].map((index) => (
            <Carousel.Indicator key={index} index={index}>
              <Circle aria-hidden />
            </Carousel.Indicator>
          ))}
        </Carousel.IndicatorGroup>
        <Carousel.NextTrigger aria-label="Next">
          <ChevronRight aria-hidden />
        </Carousel.NextTrigger>
        <Carousel.AutoplayTrigger aria-label="Toggle autoplay">
          <Carousel.AutoplayIndicator fallback={<Play aria-hidden />}>
            <Pause aria-hidden />
          </Carousel.AutoplayIndicator>
        </Carousel.AutoplayTrigger>
        <Carousel.ProgressText>
          <Carousel.Context>{(api) => `${api.page + 1} / 3`}</Carousel.Context>
        </Carousel.ProgressText>
      </Carousel.Control>
    </Carousel.Root>
  );
}

describe('Carousel', () => {
  it('supports next/previous, keyboard indicator activation and autoplay pause control', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    expect(screen.getByRole('region', { name: 'Wallet announcements' })).not.toBeNull();
    const indicators = Array.from(
      document.querySelectorAll<HTMLButtonElement>('[data-part="indicator"]'),
    );
    await waitFor(() =>
      expect(
        (document.querySelector('[data-part="next-trigger"]') as HTMLButtonElement).disabled,
      ).toBe(false),
    );
    expect(indicators[0]?.hasAttribute('data-current')).toBe(true);
    indicators[1]?.focus();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(indicators[1]?.hasAttribute('data-current')).toBe(true));
    indicators[2]?.focus();
    await user.keyboard(' ');
    await waitFor(() => expect(indicators[2]?.hasAttribute('data-current')).toBe(true));
    await user.click(document.querySelector('[data-part="prev-trigger"]') as HTMLElement);
    await waitFor(() => expect(indicators[1]?.hasAttribute('data-current')).toBe(true));
    const autoplay = document.querySelector('[data-part="autoplay-trigger"]') as HTMLButtonElement;
    await user.click(autoplay);
    await waitFor(() => expect(autoplay.hasAttribute('data-pressed')).toBe(true));
    expect(screen.getByRole('button', { name: 'Toggle autoplay' })).not.toBeNull();
  });

  it('keeps a controlled page caller-owned and supports a default page', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    const { unmount } = render(<Fixture page={1} onPageChange={onPageChange} />);
    await waitFor(() =>
      expect(
        (document.querySelector('[data-part="next-trigger"]') as HTMLButtonElement).disabled,
      ).toBe(false),
    );
    onPageChange.mockClear();
    const indicators = Array.from(
      document.querySelectorAll<HTMLButtonElement>('[data-part="indicator"]'),
    );
    await user.click(document.querySelector('[data-part="next-trigger"]') as HTMLElement);
    await waitFor(() =>
      expect(onPageChange).toHaveBeenCalledWith(expect.objectContaining({ page: 2 })),
    );
    expect(indicators[1]?.hasAttribute('data-current')).toBe(true);
    unmount();
    render(<Fixture defaultPage={2} />);
    await waitFor(() =>
      expect(
        document.querySelector('[data-part="indicator"][data-current][data-index="2"]'),
      ).not.toBeNull(),
    );
  });

  it('forwards refs, merges classes and exposes recipe/public API', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <CarouselRoot
        ref={ref}
        aria-label="Wallet announcements"
        className="consumer"
        size="lg"
        slideCount={0}
        variant="subtle"
      />,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(
      carouselRecipe({ size: 'lg', variant: 'subtle' }).root,
    );
    expect(ref.current?.className).toContain('consumer');
    expect(PublicCarousel.Root).toBe(Carousel.Root);
  });

  it('SSR renders and hydrates deterministic slide metadata', async () => {
    const view = <Fixture defaultPage={1} />;
    const container = document.createElement('div');
    container.innerHTML = renderToString(view);
    document.body.append(container);
    expect(container.querySelectorAll('[data-part="item"]')).toHaveLength(3);
    const errors: unknown[][] = [];
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, view);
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

  it('guards styled parts outside Root', () => {
    expect(() => render(<Carousel.ItemGroup />)).toThrow(
      'Carousel compound components must be used within Carousel.Root or Carousel.RootProvider.',
    );
  });
});
