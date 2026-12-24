import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { X } from '../../icons';
import { Dialog, dialogRecipe } from './index';

function DialogFixture({ disabled = false }: { disabled?: boolean }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger disabled={disabled}>Open dialog</Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>Account details</Dialog.Title>
          <Dialog.Description>Review your account.</Dialog.Description>
          <Dialog.CloseTrigger aria-label="Close dialog">
            <X aria-hidden />
          </Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
}

describe('Dialog', () => {
  it('opens with keyboard, exposes labelled dialog semantics, and restores focus on Escape', async () => {
    const user = userEvent.setup();
    render(<DialogFixture />);

    const trigger = screen.getByRole('button', { name: 'Open dialog' });
    trigger.focus();
    await user.keyboard('{Enter}');

    const dialog = await screen.findByRole('dialog', {
      name: 'Account details',
    });
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.getAttribute('aria-describedby')).toBe(
      screen.getByText('Review your account.').id,
    );

    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true);
    });
    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Account details' })).toBeNull();
      expect(document.activeElement).toBe(trigger);
    });
  });

  it('does not open from a disabled trigger', async () => {
    const user = userEvent.setup();
    render(<DialogFixture disabled />);

    const trigger = screen.getByRole('button', { name: 'Open dialog' });
    expect(trigger.hasAttribute('disabled')).toBe(true);
    await user.click(trigger);

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('reports controlled close requests without taking ownership', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Dialog.Root open onOpenChange={onOpenChange}>
        <Dialog.Trigger>Open dialog</Dialog.Trigger>
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>Controlled dialog</Dialog.Title>
            <Dialog.CloseTrigger aria-label="Close dialog">
              <X aria-hidden />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>,
    );

    await user.click(screen.getByRole('button', { name: 'Close dialog' }));

    expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false }));
    expect(screen.getByRole('dialog', { name: 'Controlled dialog' })).toBeTruthy();
  });

  it('closes nested dialogs from the top layer and restores focus in stack order', async () => {
    const user = userEvent.setup();

    render(
      <Dialog.Root>
        <Dialog.Trigger>Open outer dialog</Dialog.Trigger>
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>Outer dialog</Dialog.Title>
            <Dialog.Root>
              <Dialog.Trigger>Open inner dialog</Dialog.Trigger>
              <Dialog.Positioner>
                <Dialog.Content>
                  <Dialog.Title>Inner dialog</Dialog.Title>
                  <Dialog.CloseTrigger aria-label="Close inner dialog">
                    <X aria-hidden />
                  </Dialog.CloseTrigger>
                </Dialog.Content>
              </Dialog.Positioner>
            </Dialog.Root>
            <Dialog.CloseTrigger aria-label="Close outer dialog">
              <X aria-hidden />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>,
    );

    const outerTrigger = screen.getByRole('button', { name: 'Open outer dialog' });
    await user.click(outerTrigger);

    const innerTrigger = screen.getByRole('button', { name: 'Open inner dialog' });
    await user.click(innerTrigger);

    expect(screen.getByRole('dialog', { name: 'Outer dialog' })).toBeTruthy();
    expect(screen.getByRole('dialog', { name: 'Inner dialog' })).toBeTruthy();

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Inner dialog' })).toBeNull();
      expect(screen.getByRole('dialog', { name: 'Outer dialog' })).toBeTruthy();
      expect(document.activeElement).toBe(innerTrigger);
    });

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Outer dialog' })).toBeNull();
      expect(document.activeElement).toBe(outerTrigger);
    });
  });

  it('forwards content refs and applies the selected size recipe', () => {
    const contentRef = createRef<HTMLDivElement>();
    const expectedClass = dialogRecipe({ size: 'lg' }).content;

    render(
      <Dialog.Root defaultOpen size="lg">
        <Dialog.Positioner>
          <Dialog.Content ref={contentRef} className="consumer-class">
            <Dialog.Title>Ref dialog</Dialog.Title>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>,
    );

    expect(contentRef.current).toBeInstanceOf(HTMLDivElement);
    expect(contentRef.current?.className).toContain(expectedClass);
    expect(contentRef.current?.className).toContain('consumer-class');
  });
});
