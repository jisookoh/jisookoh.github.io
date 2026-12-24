import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import type { RefObject } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { Drawer as PublicDrawer } from '@repo/ui';

import { X } from '../../icons';
import { Drawer, drawerRecipe } from './index';
import type { DrawerRootProps } from './index';

async function waitForLayer() {
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}

interface FixtureProps extends Pick<
  DrawerRootProps,
  'defaultOpen' | 'modal' | 'onOpenChange' | 'open' | 'snapPoint'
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
  snapPoint,
}: FixtureProps) {
  const layer = (
    <>
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content>
          <Drawer.Grabber>
            <Drawer.GrabberIndicator />
          </Drawer.Grabber>
          <Drawer.Title>Wallet settings</Drawer.Title>
          <Drawer.Description>Review drawer details.</Drawer.Description>
          <button type="button">Secondary action</button>
          <Drawer.CloseTrigger aria-label="Close drawer">
            <X aria-hidden />
          </Drawer.CloseTrigger>
        </Drawer.Content>
      </Drawer.Positioner>
    </>
  );

  return (
    <Drawer.Root
      defaultOpen={defaultOpen}
      modal={modal}
      onOpenChange={onOpenChange}
      open={open}
      snapPoint={snapPoint}
      snapPoints={[0.5, 1]}
    >
      <Drawer.Trigger disabled={disabledTrigger}>Open drawer</Drawer.Trigger>
      {portalContainer ? (
        <Drawer.Portal container={portalContainer}>{layer}</Drawer.Portal>
      ) : (
        <Drawer.Portal>{layer}</Drawer.Portal>
      )}
    </Drawer.Root>
  );
}

describe('Drawer', () => {
  it('opens by keyboard, traps focus, closes on Escape and restores focus', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Open drawer' });
    trigger.focus();
    await user.keyboard('{Enter}');
    const dialog = await screen.findByRole('dialog', { name: 'Wallet settings' });
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.getAttribute('aria-describedby')).toBe(
      screen.getByText('Review drawer details.').id,
    );
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
    await user.tab();
    expect(dialog.contains(document.activeElement)).toBe(true);
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Wallet settings' })).toBeNull();
      expect(document.activeElement).toBe(trigger);
    });
  });

  it('dismisses outside and keeps controlled state caller-owned', async () => {
    const onOpenChange = vi.fn();
    const { unmount } = render(
      <>
        <Fixture defaultOpen modal={false} />
        <button type="button">Outside</button>
      </>,
    );
    await waitForLayer();
    const outside = screen.getByRole('button', { name: 'Outside' });
    fireEvent.pointerDown(outside);
    fireEvent.focusIn(outside);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());

    unmount();
    render(<Fixture open onOpenChange={onOpenChange} snapPoint={0.5} />);
    await userEvent.setup().click(screen.getByRole('button', { name: 'Close drawer' }));
    expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false }));
    expect(screen.getByRole('dialog', { name: 'Wallet settings' })).toBeTruthy();
  });

  it('respects a disabled trigger', async () => {
    const user = userEvent.setup();
    render(<Fixture disabledTrigger />);
    const trigger = screen.getByRole('button', { name: 'Open drawer' });
    expect((trigger as HTMLButtonElement).disabled).toBe(true);
    await user.click(trigger);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('supports portal containers, refs, static variants and public imports', async () => {
    const portal = document.createElement('div');
    document.body.append(portal);
    const contentRef = createRef<HTMLDivElement>();
    render(
      <Drawer.Root defaultOpen size="sm" variant="subtle">
        <Drawer.Portal container={{ current: portal }}>
          <Drawer.Positioner>
            <Drawer.Content ref={contentRef} className="consumer">
              <Drawer.Title>Custom drawer</Drawer.Title>
            </Drawer.Content>
          </Drawer.Positioner>
        </Drawer.Portal>
      </Drawer.Root>,
    );
    await waitFor(() => expect(portal.contains(contentRef.current)).toBe(true));
    expect(contentRef.current?.className).toContain(
      drawerRecipe({ size: 'sm', variant: 'subtle' }).content,
    );
    expect(contentRef.current?.className).toContain('consumer');
    expect(PublicDrawer.Root).toBe(Drawer.Root);
    portal.remove();
  });

  it('guards styled parts and hydrates deterministic closed markup', async () => {
    expect(() => render(<Drawer.Content />)).toThrow(
      'Drawer compound components must be used within Drawer.Root or Drawer.RootProvider.',
    );
    const view = <Fixture />;
    const markup = renderToString(view);
    expect(markup).toContain('data-scope="drawer"');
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
