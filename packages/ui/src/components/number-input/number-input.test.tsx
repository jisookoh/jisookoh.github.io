import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { NumberInput as PublicNumberInput } from '@repo/ui';

import { Minus, Plus } from '../../icons';
import { NumberInput, NumberInputInput, NumberInputRoot, numberInputRecipe } from './index';
import type { NumberInputRootProps } from './index';

const numberInputTypeExample: NumberInputRootProps = {
  defaultValue: '4',
  min: 0,
  max: 100,
};
void numberInputTypeExample;

function NumberInputFixture({
  disabled = false,
  invalid = false,
  readOnly = false,
}: {
  disabled?: boolean;
  invalid?: boolean;
  readOnly?: boolean;
}) {
  return (
    <NumberInput.Root
      defaultValue="4"
      disabled={disabled}
      invalid={invalid}
      max={100}
      min={0}
      readOnly={readOnly}
      step={2}
    >
      <NumberInput.Label>Confirmations</NumberInput.Label>
      <NumberInput.Control>
        <NumberInput.DecrementTrigger aria-label="decrement value">
          <Minus aria-hidden />
        </NumberInput.DecrementTrigger>
        <NumberInput.Input />
        <NumberInput.IncrementTrigger aria-label="increment value">
          <Plus aria-hidden />
        </NumberInput.IncrementTrigger>
      </NumberInput.Control>
      <NumberInput.ValueText />
    </NumberInput.Root>
  );
}

describe('NumberInput', () => {
  it('renders an accessible spinbutton with its label and numeric ARIA values', () => {
    render(<NumberInputFixture />);

    const input = screen.getByRole('spinbutton', { name: 'Confirmations' });
    expect(input.getAttribute('aria-valuemin')).toBe('0');
    expect(input.getAttribute('aria-valuemax')).toBe('100');
    expect(input.getAttribute('aria-valuenow')).toBe('4');
  });

  it('supports the NumberInput keyboard model', async () => {
    const user = userEvent.setup();
    render(<NumberInputFixture />);

    const input = screen.getByRole('spinbutton', { name: 'Confirmations' });
    await user.click(input);
    await user.keyboard('{ArrowUp}');
    expect(input.getAttribute('aria-valuenow')).toBe('6');

    await user.keyboard('{ArrowDown}');
    expect(input.getAttribute('aria-valuenow')).toBe('4');

    await user.keyboard('{Home}');
    expect(input.getAttribute('aria-valuenow')).toBe('0');

    await user.keyboard('{End}');
    expect(input.getAttribute('aria-valuenow')).toBe('100');
  });

  it('keeps a controlled value owned by the caller', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <NumberInput.Root max={10} min={0} onValueChange={onValueChange} value="4">
        <NumberInput.Label>Controlled amount</NumberInput.Label>
        <NumberInput.Control>
          <NumberInput.Input />
          <NumberInput.IncrementTrigger aria-label="increment value">
            <Plus aria-hidden />
          </NumberInput.IncrementTrigger>
        </NumberInput.Control>
      </NumberInput.Root>,
    );

    const input = screen.getByRole('spinbutton', { name: 'Controlled amount' });
    await user.click(input);
    await user.keyboard('{ArrowUp}');

    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: '5', valueAsNumber: 5 }),
    );
    expect(input.getAttribute('aria-valuenow')).toBe('4');
  });

  it('propagates disabled, invalid and readonly state without relying on color alone', () => {
    const { rerender } = render(<NumberInputFixture disabled invalid />);

    const input = screen.getByRole('spinbutton', { name: 'Confirmations' });
    expect(input.hasAttribute('disabled')).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('data-invalid')).toBe('');
    expect(screen.getByRole('button', { name: 'increment value' }).hasAttribute('disabled')).toBe(
      true,
    );

    rerender(<NumberInputFixture readOnly />);
    expect(screen.getByRole('spinbutton', { name: 'Confirmations' }).hasAttribute('readonly')).toBe(
      true,
    );
  });

  it('forwards refs, merges recipe variants and is available from the public package entry', () => {
    const rootRef = createRef<HTMLDivElement>();
    const inputRef = createRef<HTMLInputElement>();
    const expectedClass = numberInputRecipe({ size: 'sm', variant: 'subtle' }).root;

    render(
      <NumberInputRoot ref={rootRef} size="sm" variant="subtle" className="consumer-class">
        <NumberInput.Control>
          <NumberInputInput ref={inputRef} />
        </NumberInput.Control>
      </NumberInputRoot>,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(inputRef.current).toBeInstanceOf(HTMLInputElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    expect(PublicNumberInput.Root).toBe(NumberInput.Root);
  });

  it('throws a clear error when a styled part is rendered outside Root', () => {
    expect(() => render(<NumberInput.Input />)).toThrow(
      'NumberInput compound components must be used within NumberInput.Root or NumberInput.RootProvider.',
    );
  });
});
