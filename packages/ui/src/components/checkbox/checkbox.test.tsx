import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Checkbox as PublicCheckbox } from '@repo/ui';

import { Check } from '../../icons';
import { Checkbox, CheckboxRoot, checkboxRecipe } from './index';
import type { CheckboxRootProps } from './index';

const typeExample = {
  defaultChecked: true,
  name: 'approved',
  size: 'md',
} satisfies CheckboxRootProps;
void typeExample;

function Fixture(
  props: Pick<CheckboxRootProps, 'checked' | 'defaultChecked' | 'disabled' | 'onCheckedChange'>,
) {
  return (
    <Checkbox.Root name="approved" {...props}>
      <Checkbox.Control>
        <Checkbox.Indicator>
          <Check aria-hidden />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>Approve transfer</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  );
}

describe('Checkbox', () => {
  it('supports uncontrolled Space interaction and native form state', async () => {
    const user = userEvent.setup();
    render(<Fixture defaultChecked={false} />);

    const checkbox = screen.getByRole('checkbox', { name: 'Approve transfer' });
    checkbox.focus();
    await user.keyboard(' ');

    expect((checkbox as HTMLInputElement).checked).toBe(true);
    expect(checkbox.closest('[data-part="root"]')?.getAttribute('data-state')).toBe('checked');
  });

  it('shows the check indicator only when checked', async () => {
    const user = userEvent.setup();
    const { container } = render(<Fixture defaultChecked={false} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Approve transfer' });
    const indicator = container.querySelector('[data-part="indicator"]');

    expect(indicator?.hasAttribute('hidden')).toBe(true);
    await user.click(checkbox);
    expect(indicator?.hasAttribute('hidden')).toBe(false);
    await user.click(checkbox);
    expect(indicator?.hasAttribute('hidden')).toBe(true);
  });

  it('keeps controlled state owned by the caller', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Fixture checked={false} onCheckedChange={onCheckedChange} />);

    await user.click(screen.getByRole('checkbox', { name: 'Approve transfer' }));

    expect(onCheckedChange).toHaveBeenCalledWith(expect.objectContaining({ checked: true }));
    expect(
      screen
        .getByRole('checkbox', { name: 'Approve transfer' })
        .closest('[data-part="root"]')
        ?.getAttribute('data-state'),
    ).toBe('unchecked');
  });

  it('blocks a disabled checkbox', async () => {
    const user = userEvent.setup();
    render(<Fixture defaultChecked={false} disabled />);

    const checkbox = screen.getByRole('checkbox', { name: 'Approve transfer' });
    expect((checkbox as HTMLInputElement).disabled).toBe(true);
    await user.click(checkbox);
    expect((checkbox as HTMLInputElement).checked).toBe(false);
  });

  it('forwards refs, merges recipe classes and is root-importable', () => {
    const ref = createRef<HTMLLabelElement>();
    const expectedClass = checkboxRecipe({ size: 'lg' }).root;
    render(<CheckboxRoot ref={ref} size="lg" className="consumer-class" />);

    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicCheckbox.Root).toBe(Checkbox.Root);
  });
});
