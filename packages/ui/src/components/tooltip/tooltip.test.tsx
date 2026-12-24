import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Tooltip as PublicTooltip } from '@repo/ui';
import { Tooltip, tooltipRecipe } from './index';
function Fixture({
  disabled = false,
  open,
  onOpenChange,
}: {
  disabled?: boolean;
  open?: boolean;
  onOpenChange?: (details: { open: boolean }) => void;
}) {
  return (
    <Tooltip.Root
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      openDelay={0}
      closeDelay={0}
    >
      <Tooltip.Trigger>Info</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Content>Helpful text</Tooltip.Content>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
describe('Tooltip', () => {
  it('opens on focus, exposes aria and closes with Escape', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    await user.tab();
    const trigger = screen.getByRole('button', { name: 'Info' });
    const tip = await screen.findByRole('tooltip');
    expect(trigger.getAttribute('aria-describedby')).toBe(tip.id);
    await user.keyboard('{Escape}');
    await waitFor(() => expect(tip.hidden).toBe(true));
  });
  it('supports controlled and disabled states', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const { unmount } = render(<Fixture open onOpenChange={change} />);
    screen.getByRole('button', { name: 'Info' }).focus();
    await user.keyboard('{Escape}');
    expect(change).toHaveBeenCalledWith(expect.objectContaining({ open: false }));
    expect(screen.getByRole('tooltip')).toBeTruthy();
    unmount();
    render(<Fixture disabled />);
    await user.tab();
    expect(screen.queryByRole('tooltip')).toBeNull();
  });
  it('supports refs, variants, portals and public import', () => {
    const portal = document.createElement('div');
    document.body.append(portal);
    const ref = createRef<HTMLDivElement>();
    render(
      <Tooltip.Root defaultOpen size="sm" variant="subtle">
        <Tooltip.Trigger>Open</Tooltip.Trigger>
        <Tooltip.Portal container={{ current: portal }}>
          <Tooltip.Positioner>
            <Tooltip.Content ref={ref} className="consumer">
              Tip
            </Tooltip.Content>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>,
    );
    expect(ref.current?.className).toContain(
      tooltipRecipe({ size: 'sm', variant: 'subtle' }).content,
    );
    expect(PublicTooltip.Root).toBe(Tooltip.Root);
    portal.remove();
  });
  it('guards context and hydrates closed SSR markup', async () => {
    expect(() => render(<Tooltip.Content />)).toThrow(
      'Tooltip compound components must be used within Tooltip.Root or Tooltip.RootProvider.',
    );
    const view = <Fixture />;
    const container = document.createElement('div');
    container.innerHTML = renderToString(view);
    document.body.append(container);
    const errors: unknown[][] = [];
    const spy = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, view);
    await act(async () => Promise.resolve());
    expect(
      errors
        .flat()
        .some((value) => typeof value === 'string' && value.toLowerCase().includes('hydration')),
    ).toBe(false);
    await act(async () => root.unmount());
    spy.mockRestore();
    container.remove();
  });
});
