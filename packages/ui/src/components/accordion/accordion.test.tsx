import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ChevronDown } from '../../icons';
import { Accordion, AccordionRoot, accordionRecipe } from './index';

function AccordionFixture({ disabled = false }: { disabled?: boolean }) {
  return (
    <Accordion.Root defaultValue={['one']}>
      <Accordion.Item value="one">
        <Accordion.ItemTrigger>
          One
          <Accordion.ItemIndicator>
            <ChevronDown aria-hidden />
          </Accordion.ItemIndicator>
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>First panel</Accordion.ItemContent>
      </Accordion.Item>
      <Accordion.Item value="two" disabled={disabled}>
        <Accordion.ItemTrigger>
          Two
          <Accordion.ItemIndicator>
            <ChevronDown aria-hidden />
          </Accordion.ItemIndicator>
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>Second panel</Accordion.ItemContent>
      </Accordion.Item>
    </Accordion.Root>
  );
}

describe('Accordion', () => {
  it('supports uncontrolled disclosure and exposes the expected ARIA relationship', async () => {
    const user = userEvent.setup();
    render(<AccordionFixture />);

    const secondTrigger = screen.getByRole('button', { name: 'Two' });
    expect(secondTrigger.getAttribute('aria-expanded')).toBe('false');

    await user.click(secondTrigger);

    expect(secondTrigger.getAttribute('aria-expanded')).toBe('true');
    const panel = screen.getByRole('region', { name: 'Two' });
    expect(panel.getAttribute('aria-labelledby')).toBe(secondTrigger.id);
  });

  it('moves focus with the accordion keyboard pattern', async () => {
    const user = userEvent.setup();
    render(<AccordionFixture />);

    const firstTrigger = screen.getByRole('button', { name: 'One' });
    const secondTrigger = screen.getByRole('button', { name: 'Two' });
    firstTrigger.focus();

    await user.keyboard('{ArrowDown}');

    expect(document.activeElement).toBe(secondTrigger);
  });

  it('does not activate a disabled item', async () => {
    const user = userEvent.setup();
    render(<AccordionFixture disabled />);

    const secondTrigger = screen.getByRole('button', { name: 'Two' });
    expect(secondTrigger.hasAttribute('disabled')).toBe(true);

    await user.click(secondTrigger);

    expect(secondTrigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('keeps controlled value ownership with the caller', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Accordion.Root value={['one']} onValueChange={onValueChange}>
        <Accordion.Item value="one">
          <Accordion.ItemTrigger>One</Accordion.ItemTrigger>
          <Accordion.ItemContent>First panel</Accordion.ItemContent>
        </Accordion.Item>
        <Accordion.Item value="two">
          <Accordion.ItemTrigger>Two</Accordion.ItemTrigger>
          <Accordion.ItemContent>Second panel</Accordion.ItemContent>
        </Accordion.Item>
      </Accordion.Root>,
    );

    await user.click(screen.getByRole('button', { name: 'Two' }));

    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: ['two'] }));
    expect(screen.getByRole('button', { name: 'One' }).getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('button', { name: 'Two' }).getAttribute('aria-expanded')).toBe('false');
  });

  it('forwards refs and merges recipe variants with className', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = accordionRecipe({
      size: 'sm',
      variant: 'plain',
    }).root;

    render(<AccordionRoot ref={rootRef} size="sm" variant="plain" className="consumer-class" />);

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
  });

  it('fails clearly when a styled part is rendered outside Root', () => {
    expect(() => render(<Accordion.Item value="outside" />)).toThrow(
      'Accordion compound components must be used within Accordion.Root or Accordion.RootProvider.',
    );
  });
});
