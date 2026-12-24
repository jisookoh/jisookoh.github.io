import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Splitter as PublicSplitter } from '@repo/ui';

import { Splitter, SplitterRoot, splitterRecipe } from './index';
import type { SplitterRootProps } from './index';

const panels = [
  { collapsedSize: 0, collapsible: true, id: 'summary', minSize: 20 },
  { id: 'details', minSize: 20 },
];

const typeExample: SplitterRootProps = {
  density: 'sm',
  panels,
  size: [60, 40],
};
void typeExample;

interface FixtureProps {
  disabled?: boolean;
  onResize?: SplitterRootProps['onResize'];
  size?: SplitterRootProps['size'];
}

function prepareSplitterGeometry(node: HTMLDivElement | null) {
  if (!node) return;
  node.getBoundingClientRect = () => ({
    bottom: 400,
    height: 400,
    left: 0,
    right: 800,
    top: 0,
    width: 800,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });
}

function Fixture({ disabled, onResize, size }: FixtureProps = {}) {
  return (
    <Splitter.Root
      defaultSize={size === undefined ? [50, 50] : undefined}
      onResize={onResize}
      panels={panels}
      ref={prepareSplitterGeometry}
      size={size}
    >
      <Splitter.Panel id="summary">Summary panel</Splitter.Panel>
      <Splitter.ResizeTrigger
        aria-label="Resize summary and details"
        disabled={disabled}
        id="summary:details"
      >
        <Splitter.ResizeTriggerIndicator />
      </Splitter.ResizeTrigger>
      <Splitter.Panel id="details">Details panel</Splitter.Panel>
    </Splitter.Root>
  );
}

describe('Splitter', () => {
  it('exposes separator ARIA and resizes with Arrow/Home/End/Enter', async () => {
    const user = userEvent.setup();
    const onResize = vi.fn();
    render(<Fixture onResize={onResize} />);
    const separator = screen.getByRole('separator', {
      name: 'Resize summary and details',
    });
    expect(separator.getAttribute('aria-orientation')).toBe('horizontal');
    expect(separator.getAttribute('aria-valuenow')).toBe('50');
    await act(async () => Promise.resolve());
    separator.focus();
    await user.keyboard('{ArrowRight}');
    await waitFor(() => expect(onResize).toHaveBeenCalled());
    expect(Number(separator.getAttribute('aria-valuenow'))).toBeGreaterThan(50);
    await user.keyboard('{Home}');
    await waitFor(() => expect(separator.getAttribute('aria-valuenow')).toBe('0'));
    await user.keyboard('{End}');
    expect(Number(separator.getAttribute('aria-valuenow'))).toBeGreaterThan(20);
    await user.keyboard('{Enter}');
    await waitFor(() => expect(separator.getAttribute('aria-valuenow')).toBe('0'));
  });

  it('keeps controlled sizes caller-owned and honors disabled', async () => {
    const user = userEvent.setup();
    const onResize = vi.fn();
    const { rerender } = render(<Fixture onResize={onResize} size={[60, 40]} />);
    const separator = screen.getByRole('separator');
    await act(async () => Promise.resolve());
    separator.focus();
    await user.keyboard('{ArrowRight}');
    expect(onResize).toHaveBeenCalled();
    expect(separator.getAttribute('aria-valuenow')).toBe('60');
    rerender(<Fixture disabled />);
    const disabledSeparator = screen.getByRole('separator');
    expect(disabledSeparator.hasAttribute('data-disabled')).toBe(true);
    expect(disabledSeparator.getAttribute('tabindex')).toBeNull();
  });

  it('forwards refs and preserves Ark size alongside recipe density', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <SplitterRoot
        ref={ref}
        className="consumer"
        density="lg"
        panels={panels}
        size={[55, 45]}
        variant="subtle"
      />,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(
      splitterRecipe({ density: 'lg', variant: 'subtle' }).root,
    );
    expect(ref.current?.className).toContain('consumer');
    expect(PublicSplitter.Root).toBe(Splitter.Root);
  });

  it('SSR renders and hydrates explicit initial layout', async () => {
    const view = <Fixture />;
    const container = document.createElement('div');
    container.innerHTML = renderToString(view);
    document.body.append(container);
    expect(container.querySelector('[role="separator"]')?.getAttribute('aria-valuenow')).toBe('50');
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
    expect(() => render(<Splitter.Panel id="summary" />)).toThrow(
      'Splitter compound components must be used within Splitter.Root or Splitter.RootProvider.',
    );
  });
});
