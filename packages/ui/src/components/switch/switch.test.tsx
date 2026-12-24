import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Switch as PublicSwitch } from '@repo/ui';

import { Switch, SwitchRoot, switchRecipe } from './index';
import type { SwitchRootProps } from './index';

const typeExample = {
  defaultChecked: true,
  name: 'alerts',
  readOnly: true,
  size: 'sm',
} satisfies SwitchRootProps;
void typeExample;

function Fixture(
  props: Pick<SwitchRootProps, 'checked' | 'defaultChecked' | 'disabled' | 'onCheckedChange'>,
) {
  return (
    <Switch.Root name="alerts" {...props}>
      <Switch.Label>Security alerts</Switch.Label>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.HiddenInput />
    </Switch.Root>
  );
}

describe('Switch', () => {
  it('supports uncontrolled keyboard interaction with switch semantics', async () => {
    const user = userEvent.setup();
    render(<Fixture defaultChecked={false} />);

    const control = screen.getByRole('switch', { name: 'Security alerts' });
    control.focus();
    await user.keyboard(' ');

    expect((control as HTMLInputElement).checked).toBe(true);
    expect(control.closest('[data-part="root"]')?.getAttribute('data-state')).toBe('checked');
  });

  it('preserves controlled ownership and disabled state', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const { rerender } = render(<Fixture checked={false} onCheckedChange={onCheckedChange} />);

    await user.click(screen.getByRole('switch', { name: 'Security alerts' }));
    expect(onCheckedChange).toHaveBeenCalledWith(expect.objectContaining({ checked: true }));
    expect(
      screen
        .getByRole('switch', { name: 'Security alerts' })
        .closest('[data-part="root"]')
        ?.getAttribute('data-state'),
    ).toBe('unchecked');

    rerender(<Fixture defaultChecked={false} disabled />);
    expect(
      (screen.getByRole('switch', { name: 'Security alerts' }) as HTMLInputElement).disabled,
    ).toBe(true);
  });

  it('forwards refs, applies variants and remains root-importable', () => {
    const ref = createRef<HTMLLabelElement>();
    const expectedClass = switchRecipe({ size: 'sm' }).root;
    render(<SwitchRoot ref={ref} size="sm" className="consumer-class" />);

    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicSwitch.Root).toBe(Switch.Root);
  });
});
