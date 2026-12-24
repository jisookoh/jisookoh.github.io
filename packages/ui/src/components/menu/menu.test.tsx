import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Menu as PublicMenu } from '@repo/ui';

import { Check } from '../../icons';
import { Menu, menuRecipe } from './index';
async function waitForLayer() {
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
}
function Fixture({
  disabled = false,
  open,
  onOpenChange,
  onSelect = vi.fn(),
}: {
  disabled?: boolean;
  open?: boolean;
  onOpenChange?: (d: { open: boolean }) => void;
  onSelect?: () => void;
}) {
  return (
    <Menu.Root open={open} onOpenChange={onOpenChange}>
      <Menu.Trigger disabled={disabled}>Actions</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="edit" onSelect={onSelect}>
              <Menu.ItemText>Edit</Menu.ItemText>
            </Menu.Item>
            <Menu.Item value="export">
              <Menu.ItemText>Export</Menu.ItemText>
            </Menu.Item>
            <Menu.Item value="wallet">
              <Menu.ItemText>Wallet</Menu.ItemText>
            </Menu.Item>
            <Menu.Item value="delete" disabled>
              Delete
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
describe('Menu', () => {
  it('supports keyboard roving focus, typeahead, selection and focus restore', async () => {
    const user = userEvent.setup();
    const select = vi.fn();
    render(<Fixture onSelect={select} />);
    const trigger = screen.getByRole('button', { name: 'Actions' });
    trigger.focus();
    await user.keyboard('{ArrowDown}');
    const menu = await screen.findByRole('menu');
    const first = menu.getAttribute('aria-activedescendant');
    expect(first).toBeTruthy();
    menu.focus();
    await user.keyboard('w');
    expect(menu.getAttribute('aria-activedescendant')).toContain('wallet');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(document.activeElement).toBe(trigger));
    await user.click(trigger);
    await user.click(await screen.findByText('Edit'));
    expect(select).toHaveBeenCalled();
  });
  it('closes on Escape and keeps controlled state caller-owned', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(<Fixture open onOpenChange={change} />);
    await waitForLayer();
    screen.getByRole('menu').focus();
    await user.keyboard('{Escape}');
    expect(change).toHaveBeenCalledWith(expect.objectContaining({ open: false }));
    expect(screen.getByRole('menu')).toBeTruthy();
  });
  it('respects disabled trigger', async () => {
    const user = userEvent.setup();
    render(<Fixture disabled />);
    await user.click(screen.getByRole('button', { name: 'Actions' }));
    expect(screen.queryByRole('menu')).toBeNull();
  });
  it('supports refs, static variants and public import', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Menu.Root defaultOpen size="sm" variant="subtle">
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Content ref={ref} className="consumer">
              <Menu.CheckboxItem value="grid" checked>
                Grid
                <Menu.ItemIndicator>
                  <Check aria-hidden />
                </Menu.ItemIndicator>
              </Menu.CheckboxItem>
            </Menu.Content>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    );
    expect(ref.current?.className).toContain(menuRecipe({ size: 'sm', variant: 'subtle' }).content);
    expect(PublicMenu.Root).toBe(Menu.Root);
    expect(screen.getByRole('menuitemcheckbox').getAttribute('aria-checked')).toBe('true');
  });
  it('guards context and hydrates closed SSR markup', async () => {
    expect(() => render(<Menu.Content />)).toThrow(
      'Menu compound components must be used within Menu.Root or Menu.RootProvider.',
    );
    const view = <Fixture />;
    const c = document.createElement('div');
    c.innerHTML = renderToString(view);
    document.body.append(c);
    const errors: unknown[][] = [];
    const spy = vi.spyOn(console, 'error').mockImplementation((...a: unknown[]) => errors.push(a));
    const root = hydrateRoot(c, view);
    await act(async () => Promise.resolve());
    expect(
      errors.flat().some((v) => typeof v === 'string' && v.toLowerCase().includes('hydration')),
    ).toBe(false);
    await act(async () => root.unmount());
    spy.mockRestore();
    c.remove();
  });
});
