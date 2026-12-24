import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { SegmentGroup as PublicSegmentGroup } from '@repo/ui';

import { SegmentGroup, SegmentGroupRoot, segmentGroupRecipe } from './index';
import type { SegmentGroupRootProps } from './index';

const typeExample = {
  defaultValue: 'daily',
  name: 'period',
  orientation: 'horizontal',
  size: 'sm',
} satisfies SegmentGroupRootProps;
void typeExample;

function Fixture(
  props: Pick<
    SegmentGroupRootProps,
    'defaultValue' | 'disabled' | 'onValueChange' | 'readOnly' | 'value'
  >,
) {
  return (
    <SegmentGroup.Root name="period" {...props}>
      <SegmentGroup.Label>Report period</SegmentGroup.Label>
      {['daily', 'weekly'].map((value) => (
        <SegmentGroup.Item key={value} value={value}>
          <SegmentGroup.ItemControl />
          <SegmentGroup.ItemText>{value}</SegmentGroup.ItemText>
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
      ))}
      <SegmentGroup.Indicator />
    </SegmentGroup.Root>
  );
}

describe('SegmentGroup', () => {
  it('uses radio semantics and changes selection with Arrow keys', async () => {
    const user = userEvent.setup();
    render(<Fixture defaultValue="daily" />);

    const daily = screen.getByRole('radio', { name: 'daily' });
    const weekly = screen.getByRole('radio', { name: 'weekly' });
    daily.focus();
    await user.keyboard('{ArrowRight}');

    expect((weekly as HTMLInputElement).checked).toBe(true);
    expect(document.activeElement).toBe(weekly);
    expect(screen.getByRole('radiogroup', { name: 'Report period' })).toBeTruthy();
  });

  it('preserves controlled ownership and disabled state', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(<Fixture onValueChange={onValueChange} value="daily" />);

    await user.click(screen.getByRole('radio', { name: 'weekly' }));
    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: 'weekly' }));
    expect(
      screen
        .getByRole('radio', { name: 'daily' })
        .closest('[data-part="item"]')
        ?.getAttribute('data-state'),
    ).toBe('checked');

    rerender(<Fixture defaultValue="daily" disabled />);
    expect((screen.getByRole('radio', { name: 'daily' }) as HTMLInputElement).disabled).toBe(true);
  });

  it('forwards refs, applies recipe variants and is root-importable', () => {
    const ref = createRef<HTMLDivElement>();
    const expectedClass = segmentGroupRecipe({ size: 'sm' }).root;
    render(<SegmentGroupRoot ref={ref} size="sm" className="consumer-class" />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(expectedClass);
    expect(ref.current?.className).toContain('consumer-class');
    expect(PublicSegmentGroup.Root).toBe(SegmentGroup.Root);
  });
});
