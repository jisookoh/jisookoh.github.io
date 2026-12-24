import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import type { RefObject } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { HoverCard as PublicHoverCard } from '@repo/ui';

import { HoverCard, hoverCardRecipe } from './index';
import type { HoverCardRootProps } from './index';

async function waitForLayer() {
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

interface FixtureProps extends Pick<
  HoverCardRootProps,
  'defaultOpen' | 'disabled' | 'onOpenChange' | 'open'
> {
  portalContainer?: RefObject<HTMLElement | null>;
}

function Fixture({ defaultOpen, disabled, onOpenChange, open, portalContainer }: FixtureProps) {
  const layer = (
    <HoverCard.Positioner data-testid="hover-card-positioner">
      <HoverCard.Content data-testid="hover-card-content">
        <HoverCard.Arrow>
          <HoverCard.ArrowTip />
        </HoverCard.Arrow>
        Wallet administrator profile
        <a href="#profile">View profile</a>
      </HoverCard.Content>
    </HoverCard.Positioner>
  );
  return (
    <HoverCard.Root
      closeDelay={0}
      defaultOpen={defaultOpen}
      disabled={disabled}
      onOpenChange={onOpenChange}
      open={open}
      openDelay={0}
      positioning={{ placement: 'bottom-start' }}
    >
      <HoverCard.Trigger>Wallet admin</HoverCard.Trigger>
      {portalContainer ? (
        <HoverCard.Portal container={portalContainer}>{layer}</HoverCard.Portal>
      ) : (
        <HoverCard.Portal>{layer}</HoverCard.Portal>
      )}
    </HoverCard.Root>
  );
}

describe('HoverCard', () => {
  it('opens for keyboard focus, keeps content reachable and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Wallet admin' });
    trigger.focus();
    await waitFor(() => expect(screen.getByTestId('hover-card-content')).toBeTruthy());
    expect(document.activeElement).toBe(trigger);
    await waitForLayer();
    await user.keyboard('{Escape}');
    await waitFor(() =>
      expect((screen.getByTestId('hover-card-content') as HTMLDivElement).hidden).toBe(true),
    );
    expect(document.activeElement).toBe(trigger);
  });

  it('opens on hover and dismisses when focus moves outside', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Fixture />
        <button type="button">Outside</button>
      </>,
    );
    await user.hover(screen.getByRole('button', { name: 'Wallet admin' }));
    await waitFor(() => expect(screen.getByTestId('hover-card-content')).toBeTruthy());
    await waitForLayer();
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    await waitFor(() =>
      expect((screen.getByTestId('hover-card-content') as HTMLDivElement).hidden).toBe(true),
    );
  });

  it('keeps controlled state caller-owned and supports disabled state', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <HoverCard.Root open onOpenChange={onOpenChange}>
        <HoverCard.Trigger>Wallet admin</HoverCard.Trigger>
        <HoverCard.Context>
          {(api) => (
            <button type="button" onClick={() => api.setOpen(false)}>
              Request close
            </button>
          )}
        </HoverCard.Context>
        <HoverCard.Content data-testid="hover-card-content">Profile</HoverCard.Content>
      </HoverCard.Root>,
    );
    await user.click(screen.getByRole('button', { name: 'Request close' }));
    expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false }));
    expect(screen.getByTestId('hover-card-content')).toBeTruthy();
    rerender(<Fixture disabled />);
    const disabledTrigger = screen.getByRole('button', { name: 'Wallet admin' });
    disabledTrigger.focus();
    await waitForLayer();
    expect((screen.getByTestId('hover-card-content') as HTMLDivElement).hidden).toBe(true);
  });

  it('supports portals, refs, variants and public imports', async () => {
    const portal = document.createElement('div');
    document.body.append(portal);
    const ref = createRef<HTMLDivElement>();
    render(
      <HoverCard.Root defaultOpen openDelay={0} size="sm" variant="subtle">
        <HoverCard.Trigger>Admin</HoverCard.Trigger>
        <HoverCard.Portal container={{ current: portal }}>
          <HoverCard.Positioner>
            <HoverCard.Content ref={ref} className="consumer">
              Profile
            </HoverCard.Content>
          </HoverCard.Positioner>
        </HoverCard.Portal>
      </HoverCard.Root>,
    );
    await waitFor(() => expect(portal.contains(ref.current)).toBe(true));
    expect(ref.current?.className).toContain(
      hoverCardRecipe({ size: 'sm', variant: 'subtle' }).content,
    );
    expect(ref.current?.className).toContain('consumer');
    expect(PublicHoverCard.Root).toBe(HoverCard.Root);
    portal.remove();
  });

  it('guards context and hydrates deterministic closed markup', async () => {
    expect(() => render(<HoverCard.Content />)).toThrow(
      'HoverCard compound components must be used within HoverCard.Root or HoverCard.RootProvider.',
    );
    const view = <Fixture />;
    const markup = renderToString(view);
    expect(markup).toContain('data-scope="hover-card"');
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
