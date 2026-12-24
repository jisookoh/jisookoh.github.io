import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Toggle as PublicToggle } from '@repo/ui';

import { Toggle, ToggleRoot, toggleRecipe } from './index';
import type { ToggleRootProps } from './index';

const typeExample = {
  defaultPressed: true,
  disabled: false,
  size: 'lg',
} satisfies ToggleRootProps;
void typeExample;

describe('Toggle', () => {
  it('supports uncontrolled Space activation with aria-pressed', async () => {
    const user = userEvent.setup();
    render(<Toggle.Root defaultPressed={false}>Pin wallet</Toggle.Root>);

    const toggle = screen.getByRole('button', { name: 'Pin wallet' });
    toggle.focus();
    await user.keyboard(' ');

    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toggle.getAttribute('data-state')).toBe('on');
  });

  it('preserves controlled ownership and blocks disabled activation', async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    const { rerender } = render(
      <Toggle.Root pressed={false} onPressedChange={onPressedChange}>
        Pin wallet
      </Toggle.Root>,
    );

    await user.click(screen.getByRole('button', { name: 'Pin wallet' }));
    expect(onPressedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole('button', { name: 'Pin wallet' }).getAttribute('aria-pressed')).toBe(
      'false',
    );

    rerender(<Toggle.Root disabled>Pin wallet</Toggle.Root>);
    expect((screen.getByRole('button', { name: 'Pin wallet' }) as HTMLButtonElement).disabled).toBe(
      true,
    );
  });

  it('forwards refs, applies variants and is root-importable', () => {
    const ref = createRef<HTMLButtonElement>();
    const expectedClass = toggleRecipe({ size: 'lg' }).root;
    render(
      <ToggleRoot ref={ref} size="lg" className="consumer-class">
        Pin
      </ToggleRoot>,
    );

    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicToggle.Root).toBe(Toggle.Root);
  });
});
