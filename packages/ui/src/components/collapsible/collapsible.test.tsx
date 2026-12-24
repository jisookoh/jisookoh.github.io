import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ChevronDown } from '../../icons';
import { Collapsible, CollapsibleRoot, collapsibleRecipe } from './index';
import type { CollapsibleRootProps } from './index';

const collapsibleTypeExample: CollapsibleRootProps = { defaultOpen: true };
void collapsibleTypeExample;

function CollapsibleFixture({ disabled = false }: { disabled?: boolean }) {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger disabled={disabled}>
        Details
        <Collapsible.Indicator>
          <ChevronDown aria-hidden />
        </Collapsible.Indicator>
      </Collapsible.Trigger>
      <Collapsible.Content>Account details</Collapsible.Content>
    </Collapsible.Root>
  );
}

describe('Collapsible', () => {
  it('renders an uncontrolled disclosure that is keyboard reachable with ARIA state', async () => {
    const user = userEvent.setup();
    render(<CollapsibleFixture />);

    const trigger = screen.getByRole('button', { name: 'Details' });
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.getAttribute('data-state')).toBe('closed');

    await user.tab();
    expect(document.activeElement).toBe(trigger);
    await user.click(trigger);

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });

  it('does not toggle a disabled trigger', async () => {
    const user = userEvent.setup();
    render(<CollapsibleFixture disabled />);

    const trigger = screen.getByRole('button', { name: 'Details' });
    expect(trigger.hasAttribute('disabled')).toBe(true);
    await user.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('reports controlled changes without changing caller-owned state', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Collapsible.Root open onOpenChange={onOpenChange}>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Content>Account details</Collapsible.Content>
      </Collapsible.Root>,
    );

    const trigger = screen.getByRole('button', { name: 'Details' });
    await user.click(trigger);

    expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false }));
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });

  it('forwards refs and preserves recipe and consumer classes', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = collapsibleRecipe({ size: 'sm', variant: 'plain' }).root;
    render(<CollapsibleRoot ref={rootRef} size="sm" variant="plain" className="consumer-class" />);

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
  });

  it('throws a clear error when a styled part is outside Root', () => {
    expect(() => render(<Collapsible.Content />)).toThrow(
      'Collapsible compound components must be used within Collapsible.Root or Collapsible.RootProvider.',
    );
  });
});
