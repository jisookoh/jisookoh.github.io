import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import type { RefObject } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Popover as PublicPopover } from '@repo/ui';

import { ChevronDown, X } from '../../icons';
import { Popover, popoverRecipe } from './index';
import type { PopoverRootProps } from './index';

async function waitForLayer() {
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

interface FixtureProps extends Pick<
  PopoverRootProps,
  'defaultOpen' | 'modal' | 'onOpenChange' | 'open'
> {
  disabledTrigger?: boolean;
  portalContainer?: RefObject<HTMLElement | null>;
}

function Fixture({
  defaultOpen,
  disabledTrigger,
  modal,
  onOpenChange,
  open,
  portalContainer,
}: FixtureProps) {
  const layer = (
    <Popover.Positioner data-testid="popover-positioner">
      <Popover.Content>
        <Popover.Arrow>
          <Popover.ArrowTip />
        </Popover.Arrow>
        <Popover.Title>Network information</Popover.Title>
        <Popover.Description>Ethereum mainnet details.</Popover.Description>
        <button type="button">Inspect network</button>
        <Popover.CloseTrigger aria-label="Close popover">
          <X aria-hidden />
        </Popover.CloseTrigger>
      </Popover.Content>
    </Popover.Positioner>
  );
  return (
    <Popover.Root
      defaultOpen={defaultOpen}
      modal={modal}
      onOpenChange={onOpenChange}
      open={open}
      positioning={{ placement: 'bottom-start' }}
    >
      <Popover.Trigger disabled={disabledTrigger}>
        Details
        <Popover.Indicator>
          <ChevronDown aria-hidden />
        </Popover.Indicator>
      </Popover.Trigger>
      {portalContainer ? (
        <Popover.Portal container={portalContainer}>{layer}</Popover.Portal>
      ) : (
        <Popover.Portal>{layer}</Popover.Portal>
      )}
    </Popover.Root>
  );
}

describe('Popover', () => {
  it('opens by keyboard, labels content, closes on Escape and restores focus', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: /Details/ });
    trigger.focus();
    await user.keyboard('{Enter}');
    const dialog = await screen.findByRole('dialog', { name: 'Network information' });
    expect(dialog.getAttribute('aria-modal')).toBeNull();
    expect(dialog.getAttribute('aria-describedby')).toBe(
      screen.getByText('Ethereum mainnet details.').id,
    );
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
      expect(document.activeElement).toBe(trigger);
    });
  });

  it('traps focus in modal mode and dismisses outside in non-modal mode', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Fixture defaultOpen modal />);
    const dialog = screen.getByRole('dialog');
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    await user.tab();
    expect(dialog.contains(document.activeElement)).toBe(true);

    rerender(
      <>
        <Fixture defaultOpen />
        <button type="button">Outside</button>
      </>,
    );
    await waitForLayer();
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }));
    fireEvent.focusIn(screen.getByRole('button', { name: 'Outside' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  it('reports controlled close requests and preserves disabled triggers', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const { rerender } = render(<Fixture open onOpenChange={onOpenChange} />);
    await user.click(screen.getByRole('button', { name: 'Close popover' }));
    expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false }));
    expect(screen.getByRole('dialog')).toBeTruthy();
    rerender(<Fixture disabledTrigger />);
    const trigger = screen.getByRole('button', { name: /Details/ });
    expect((trigger as HTMLButtonElement).disabled).toBe(true);
  });

  it('supports custom portals, refs, variants and public imports', async () => {
    const portal = document.createElement('div');
    document.body.append(portal);
    const ref = createRef<HTMLDivElement>();
    render(
      <Popover.Root defaultOpen size="lg" variant="subtle">
        <Popover.Trigger>Open</Popover.Trigger>
        <Popover.Portal container={{ current: portal }}>
          <Popover.Positioner>
            <Popover.Content ref={ref} className="consumer">
              Content
            </Popover.Content>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>,
    );
    await waitFor(() => expect(portal.contains(ref.current)).toBe(true));
    expect(ref.current?.className).toContain(
      popoverRecipe({ size: 'lg', variant: 'subtle' }).content,
    );
    expect(ref.current?.className).toContain('consumer');
    expect(PublicPopover.Root).toBe(Popover.Root);
    portal.remove();
  });

  it('guards context and hydrates deterministic closed markup', async () => {
    expect(() => render(<Popover.Content />)).toThrow(
      'Popover compound components must be used within Popover.Root or Popover.RootProvider.',
    );
    const view = <Fixture />;
    const markup = renderToString(view);
    expect(markup).toContain('data-scope="popover"');
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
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
});
