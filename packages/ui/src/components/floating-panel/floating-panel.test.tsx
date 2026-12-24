import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { FloatingPanel as PublicFloatingPanel } from '@repo/ui';

import { X } from '../../icons';
import { FloatingPanel, floatingPanelRecipe } from './index';
function Fixture({
  defaultOpen,
  disabled,
  open,
  onOpenChange,
}: {
  defaultOpen?: boolean;
  disabled?: boolean;
  open?: boolean;
  onOpenChange?: (d: { open: boolean }) => void;
} = {}) {
  return (
    <FloatingPanel.Root
      closeOnEscape
      defaultOpen={defaultOpen}
      disabled={disabled}
      open={open}
      onOpenChange={onOpenChange}
      defaultSize={{ width: 320, height: 240 }}
      defaultPosition={{ x: 20, y: 20 }}
    >
      <FloatingPanel.Trigger>Open panel</FloatingPanel.Trigger>
      <FloatingPanel.Portal>
        <FloatingPanel.Positioner>
          <FloatingPanel.Content>
            <FloatingPanel.Header>
              <FloatingPanel.DragTrigger>
                <FloatingPanel.Title>Inspector</FloatingPanel.Title>
              </FloatingPanel.DragTrigger>
              <FloatingPanel.Control>
                <FloatingPanel.StageTrigger stage="minimized">Minimize</FloatingPanel.StageTrigger>
                <FloatingPanel.CloseTrigger aria-label="Close Window">
                  <X aria-hidden />
                </FloatingPanel.CloseTrigger>
              </FloatingPanel.Control>
            </FloatingPanel.Header>
            <FloatingPanel.Body>Panel body</FloatingPanel.Body>
            <FloatingPanel.ResizeTrigger axis="se" />
          </FloatingPanel.Content>
        </FloatingPanel.Positioner>
      </FloatingPanel.Portal>
    </FloatingPanel.Root>
  );
}
describe('FloatingPanel', () => {
  it('opens with keyboard, exposes dialog and restores focus after Escape', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Open panel' });
    trigger.focus();
    await user.keyboard('{Enter}');
    const dialog = await screen.findByRole('dialog', { name: 'Inspector' });
    dialog.focus();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.activeElement).toBe(trigger);
  });
  it('supports controlled state and disabled trigger', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const { unmount } = render(<Fixture open onOpenChange={change} />);
    await user.click(screen.getByRole('button', { name: 'Close Window' }));
    expect(change).toHaveBeenCalledWith(expect.objectContaining({ open: false }));
    expect(screen.getByRole('dialog')).toBeTruthy();
    unmount();
    render(<Fixture disabled />);
    await user.click(screen.getByRole('button', { name: 'Open panel' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('supports portal, ref, recipe and public import', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <FloatingPanel.Root defaultOpen size="sm" variant="subtle">
        <FloatingPanel.Portal>
          <FloatingPanel.Positioner>
            <FloatingPanel.Content ref={ref}>
              <FloatingPanel.Title>Panel</FloatingPanel.Title>
            </FloatingPanel.Content>
          </FloatingPanel.Positioner>
        </FloatingPanel.Portal>
      </FloatingPanel.Root>,
    );
    expect(ref.current?.className).toContain(
      floatingPanelRecipe({ size: 'sm', variant: 'subtle' }).content,
    );
    expect(PublicFloatingPanel.Root).toBe(FloatingPanel.Root);
  });
  it('guards context and hydrates closed markup', async () => {
    expect(() => render(<FloatingPanel.Content />)).toThrow(
      'FloatingPanel compound components must be used within FloatingPanel.Root or FloatingPanel.RootProvider.',
    );
    const view = <Fixture />;
    const c = document.createElement('div');
    c.innerHTML = renderToString(view);
    document.body.append(c);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const root = hydrateRoot(c, view);
    await act(async () => Promise.resolve());
    expect(
      spy.mock.calls
        .flat()
        .some((v) => typeof v === 'string' && v.toLowerCase().includes('hydration')),
    ).toBe(false);
    await act(async () => root.unmount());
    spy.mockRestore();
    c.remove();
  });
});
