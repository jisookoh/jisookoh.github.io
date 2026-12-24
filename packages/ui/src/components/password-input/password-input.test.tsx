import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { PasswordInput as PublicPasswordInput } from '@repo/ui';

import { Eye, EyeOff } from '../../icons';
import { PasswordInput, PasswordInputRoot, passwordInputRecipe } from './index';
import type { PasswordInputRootProps } from './index';

const typeExample = {
  defaultVisible: false,
  disabled: false,
  invalid: true,
  size: 'md',
} satisfies PasswordInputRootProps;
void typeExample;

function Fixture(
  props: Pick<
    PasswordInputRootProps,
    'defaultVisible' | 'disabled' | 'onVisibilityChange' | 'readOnly' | 'visible'
  >,
) {
  return (
    <PasswordInput.Root {...props}>
      <PasswordInput.Label>Signing password</PasswordInput.Label>
      <PasswordInput.Control>
        <PasswordInput.Input name="password" />
        <PasswordInput.VisibilityTrigger aria-label="Toggle password visibility">
          <PasswordInput.Indicator fallback={<Eye aria-hidden />}>
            <EyeOff aria-hidden />
          </PasswordInput.Indicator>
        </PasswordInput.VisibilityTrigger>
      </PasswordInput.Control>
    </PasswordInput.Root>
  );
}

describe('PasswordInput', () => {
  it('toggles visibility with a named focusable trigger', async () => {
    const user = userEvent.setup();
    render(<Fixture defaultVisible={false} />);

    const input = screen.getByLabelText('Signing password') as HTMLInputElement;
    const trigger = screen.getByRole('button', { name: 'Toggle password visibility' });
    expect(input.type).toBe('password');

    trigger.focus();
    expect(document.activeElement).toBe(trigger);
    await user.click(trigger);

    expect(input.type).toBe('text');
    expect(trigger.getAttribute('data-state')).toBe('visible');
  });

  it('preserves controlled ownership and propagates disabled state', async () => {
    const user = userEvent.setup();
    const onVisibilityChange = vi.fn();
    const { rerender } = render(
      <Fixture onVisibilityChange={onVisibilityChange} visible={false} />,
    );

    await user.click(screen.getByRole('button', { name: 'Toggle password visibility' }));
    expect(onVisibilityChange).toHaveBeenCalledWith(expect.objectContaining({ visible: true }));
    expect((screen.getByLabelText('Signing password') as HTMLInputElement).type).toBe('password');

    rerender(<Fixture defaultVisible={false} disabled />);
    expect((screen.getByLabelText('Signing password') as HTMLInputElement).disabled).toBe(true);
    expect(
      (
        screen.getByRole('button', {
          name: 'Toggle password visibility',
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
  });

  it('forwards refs, applies variants and is root-importable', () => {
    const ref = createRef<HTMLDivElement>();
    const expectedClass = passwordInputRecipe({ size: 'md' }).root;
    render(<PasswordInputRoot ref={ref} size="md" className="consumer-class" />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicPasswordInput.Root).toBe(PasswordInput.Root);
  });
});
