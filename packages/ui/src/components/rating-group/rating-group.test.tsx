import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { RatingGroup as PublicRatingGroup } from '@repo/ui';

import { Star } from '../../icons';
import { RatingGroup, RatingGroupItem, RatingGroupRoot, ratingGroupRecipe } from './index';
import type { RatingGroupRootProps } from './index';

const ratingGroupTypeExample: RatingGroupRootProps = {
  count: 5,
  defaultValue: 3,
  name: 'service-rating',
};
void ratingGroupTypeExample;

function RatingGroupFixture({
  disabled = false,
  readOnly = false,
}: {
  disabled?: boolean;
  readOnly?: boolean;
}) {
  return (
    <RatingGroup.Root
      count={5}
      defaultValue={2}
      disabled={disabled}
      name="service"
      readOnly={readOnly}
    >
      <RatingGroup.Label>Service rating</RatingGroup.Label>
      <RatingGroup.Control>
        {[1, 2, 3, 4, 5].map((index) => (
          <RatingGroup.Item index={index} key={index}>
            <Star aria-hidden />
          </RatingGroup.Item>
        ))}
      </RatingGroup.Control>
      <RatingGroup.HiddenInput />
    </RatingGroup.Root>
  );
}

describe('RatingGroup', () => {
  it('renders a labelled radiogroup with checked and highlighted item state', () => {
    render(<RatingGroupFixture />);

    const control = screen.getByRole('radiogroup', { name: 'Service rating' });
    const secondItem = screen.getByRole('radio', { name: '2 stars' });

    expect(control.getAttribute('aria-orientation')).toBe('horizontal');
    expect(secondItem.getAttribute('aria-checked')).toBe('true');
    expect(secondItem.getAttribute('data-checked')).toBe('');
    expect(screen.getByRole('radio', { name: '1 stars' }).getAttribute('data-highlighted')).toBe(
      '',
    );
  });

  it('supports Arrow keys, Home and End from the active rating', async () => {
    const user = userEvent.setup();
    render(<RatingGroupFixture />);

    const secondItem = screen.getByRole('radio', { name: '2 stars' });
    secondItem.focus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: '3 stars' }).getAttribute('aria-checked')).toBe(
      'true',
    );

    await user.keyboard('{Home}');
    expect(screen.getByRole('radio', { name: '1 stars' }).getAttribute('aria-checked')).toBe(
      'true',
    );

    await user.keyboard('{End}');
    expect(screen.getByRole('radio', { name: '5 stars' }).getAttribute('aria-checked')).toBe(
      'true',
    );
  });

  it('keeps a controlled rating owned by the caller', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <RatingGroup.Root count={5} onValueChange={onValueChange} value={2}>
        <RatingGroup.Label>Controlled rating</RatingGroup.Label>
        <RatingGroup.Control>
          {[1, 2, 3, 4, 5].map((index) => (
            <RatingGroup.Item index={index} key={index}>
              <Star aria-hidden />
            </RatingGroup.Item>
          ))}
        </RatingGroup.Control>
      </RatingGroup.Root>,
    );

    await user.click(screen.getByRole('radio', { name: '4 stars' }));

    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: 4 }));
    expect(screen.getByRole('radio', { name: '2 stars' }).getAttribute('aria-checked')).toBe(
      'true',
    );
  });

  it('propagates disabled and readonly state to their semantic Ark parts', () => {
    const { rerender } = render(<RatingGroupFixture disabled />);

    expect(
      screen.getByRole('radiogroup', { name: 'Service rating' }).getAttribute('data-disabled'),
    ).toBe('');
    expect(screen.getByRole('radio', { name: '2 stars' }).getAttribute('aria-disabled')).toBe(
      'true',
    );

    rerender(<RatingGroupFixture readOnly />);
    expect(
      screen.getByRole('radiogroup', { name: 'Service rating' }).getAttribute('aria-readonly'),
    ).toBe('true');
    expect(screen.getByRole('radio', { name: '2 stars' }).getAttribute('data-readonly')).toBe('');
  });

  it('forwards refs, preserves recipe variants and is publicly importable', () => {
    const rootRef = createRef<HTMLDivElement>();
    const itemRef = createRef<HTMLSpanElement>();
    const expectedClass = ratingGroupRecipe({ size: 'sm', variant: 'subtle' }).root;

    render(
      <RatingGroupRoot ref={rootRef} size="sm" variant="subtle" className="consumer-class">
        <RatingGroup.Control>
          <RatingGroupItem index={1} ref={itemRef}>
            <Star aria-hidden />
          </RatingGroupItem>
        </RatingGroup.Control>
      </RatingGroupRoot>,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(itemRef.current).toBeInstanceOf(HTMLSpanElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    expect(PublicRatingGroup.Root).toBe(RatingGroup.Root);
  });

  it('throws a clear error when a styled part is rendered outside Root', () => {
    expect(() =>
      render(
        <RatingGroup.Item index={1}>
          <Star aria-hidden />
        </RatingGroup.Item>,
      ),
    ).toThrow(
      'RatingGroup compound components must be used within RatingGroup.Root or RatingGroup.RootProvider.',
    );
  });
});
