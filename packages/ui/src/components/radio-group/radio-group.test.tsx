import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { RadioGroup as PublicRadioGroup } from '@repo/ui';

import { RadioGroup, RadioGroupRoot, radioGroupRecipe } from './index';
import type { RadioGroupRootProps } from './index';

const typeExample = {
  defaultValue: 'hardware',
  name: 'signer',
  orientation: 'horizontal',
  size: 'md',
} satisfies RadioGroupRootProps;
void typeExample;

function Fixture(
  props: Pick<
    RadioGroupRootProps,
    'defaultValue' | 'disabled' | 'onValueChange' | 'readOnly' | 'value'
  >,
) {
  return (
    <RadioGroup.Root name="signer" {...props}>
      <RadioGroup.Label>Signer type</RadioGroup.Label>
      {['hardware', 'mobile'].map((value) => (
        <RadioGroup.Item key={value} value={value}>
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{value}</RadioGroup.ItemText>
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}

describe('RadioGroup', () => {
  it('supports arrow-key selection and labelled radiogroup semantics', async () => {
    const user = userEvent.setup();
    render(<Fixture defaultValue="hardware" />);

    const first = screen.getByRole('radio', { name: 'hardware' });
    const second = screen.getByRole('radio', { name: 'mobile' });
    expect(screen.getByRole('radiogroup', { name: 'Signer type' })).toBeTruthy();

    await user.tab();
    expect(document.activeElement).toBe(first);
    expect(
      first
        .closest('[data-part="item"]')
        ?.querySelector('[data-part="item-control"]')
        ?.hasAttribute('data-focus-visible'),
    ).toBe(true);
    await user.keyboard('{ArrowRight}');

    expect((second as HTMLInputElement).checked).toBe(true);
    expect(document.activeElement).toBe(second);
  });

  it('preserves controlled ownership and disabled state', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(<Fixture onValueChange={onValueChange} value="hardware" />);

    await user.click(screen.getByRole('radio', { name: 'mobile' }));
    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: 'mobile' }));
    expect(
      screen
        .getByRole('radio', { name: 'hardware' })
        .closest('[data-part="item"]')
        ?.getAttribute('data-state'),
    ).toBe('checked');

    rerender(<Fixture defaultValue="hardware" disabled />);
    expect((screen.getByRole('radio', { name: 'hardware' }) as HTMLInputElement).disabled).toBe(
      true,
    );
  });

  it('forwards refs, applies recipe variants and is root-importable', () => {
    const ref = createRef<HTMLDivElement>();
    const expectedClass = radioGroupRecipe({ size: 'lg' }).root;
    render(<RadioGroupRoot ref={ref} size="lg" className="consumer-class" />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicRadioGroup.Root).toBe(RadioGroup.Root);
  });
});
