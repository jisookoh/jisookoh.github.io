import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ToggleGroup as PublicToggleGroup } from '@repo/ui';

import { ToggleGroup, ToggleGroupRoot, toggleGroupRecipe } from './index';
import type { ToggleGroupRootProps } from './index';

const typeExample = {
  defaultValue: ['read'],
  multiple: true,
  orientation: 'horizontal',
  size: 'md',
} satisfies ToggleGroupRootProps;
void typeExample;

function Fixture(
  props: Pick<
    ToggleGroupRootProps,
    'defaultValue' | 'disabled' | 'multiple' | 'onValueChange' | 'value'
  >,
) {
  return (
    <ToggleGroup.Root aria-label="Permissions" {...props}>
      <ToggleGroup.Item value="read">Read</ToggleGroup.Item>
      <ToggleGroup.Item value="write">Write</ToggleGroup.Item>
    </ToggleGroup.Root>
  );
}

describe('ToggleGroup', () => {
  it('exposes a roving-focus composite and supports keyboard selection', async () => {
    const user = userEvent.setup();
    render(<Fixture defaultValue={['read']} />);

    const root = screen.getByRole('radiogroup', { name: 'Permissions' });
    const read = screen.getByRole('radio', { name: 'Read' });
    const write = screen.getByRole('radio', { name: 'Write' });
    expect(read.getAttribute('aria-checked')).toBe('true');
    expect(root.tabIndex).toBe(0);
    expect(read.tabIndex).toBe(-1);
    expect(write.tabIndex).toBe(-1);

    write.focus();
    await user.keyboard(' ');

    expect(write.getAttribute('aria-checked')).toBe('true');
  });

  it('preserves controlled ownership and disabled state', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(<Fixture onValueChange={onValueChange} value={['read']} />);

    await user.click(screen.getByRole('radio', { name: 'Write' }));
    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: ['write'] }));
    expect(screen.getByRole('radio', { name: 'Read' }).getAttribute('aria-checked')).toBe('true');

    rerender(<Fixture defaultValue={['read']} disabled />);
    expect((screen.getByRole('radio', { name: 'Read' }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('forwards refs, applies variants and is root-importable', () => {
    const ref = createRef<HTMLDivElement>();
    const expectedClass = toggleGroupRecipe({ size: 'md' }).root;
    render(<ToggleGroupRoot ref={ref} size="md" className="consumer-class" />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicToggleGroup.Root).toBe(ToggleGroup.Root);
  });
});
