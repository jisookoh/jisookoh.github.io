import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { DateInput as PublicDateInput } from '@repo/ui';
import { DateInput, dateInputRecipe } from './index';
import type { DateInputDateValue } from './index';
import { parseDate } from '../date-picker';
function Fixture({
  disabled,
  readOnly,
  invalid,
  value,
  onValueChange,
}: {
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  value?: DateInputDateValue[];
  onValueChange?: (d: { value: DateInputDateValue[] }) => void;
} = {}) {
  return (
    <DateInput.Root
      locale="en-US"
      name="birthday"
      defaultValue={value ? undefined : [parseDate('2026-07-30')]}
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      readOnly={readOnly}
      invalid={invalid}
    >
      <DateInput.Label>Birthday</DateInput.Label>
      <DateInput.Control>
        <DateInput.SegmentGroup>
          <DateInput.SegmentContext>
            {(segment) => <DateInput.Segment segment={segment} />}
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Control>
      <DateInput.HiddenInput />
    </DateInput.Root>
  );
}
describe('DateInput', () => {
  it('supports segment keyboard editing and controlled ownership', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(<Fixture value={[parseDate('2026-07-30')]} onValueChange={change} />);
    const segments = screen.getAllByRole('spinbutton');
    segments[0]?.focus();
    await user.keyboard('{ArrowUp}');
    expect(change).toHaveBeenCalled();
    expect(segments[0]?.getAttribute('aria-valuenow')).toBeTruthy();
  });
  it('submits its localized hidden value and preserves name', () => {
    const submit = vi.fn<(data: FormData) => void>();
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit(new FormData(event.currentTarget));
        }}
      >
        <Fixture />
        <button type="submit">Submit</button>
      </form>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
    const data = submit.mock.calls[0]?.[0];
    expect(data?.get('birthday')).toBe('7/30/2026');
  });
  it('exposes disabled invalid and readonly state', () => {
    const { rerender } = render(<Fixture disabled />);
    expect(
      screen.getAllByRole('spinbutton', { hidden: true })[0]?.getAttribute('aria-disabled'),
    ).toBe('true');
    rerender(<Fixture invalid />);
    expect(screen.getAllByRole('spinbutton')[0]?.getAttribute('aria-invalid')).toBe('true');
    rerender(<Fixture readOnly />);
    expect(screen.getAllByRole('spinbutton')[0]?.getAttribute('aria-readonly')).toBe('true');
  });
  it('supports refs, recipe variants, public import and hydration', async () => {
    const ref = createRef<HTMLDivElement>();
    const view = (
      <DateInput.Root ref={ref} locale="en-US" size="sm" variant="subtle">
        <DateInput.SegmentGroup>
          <DateInput.SegmentContext>
            {(segment) => <DateInput.Segment segment={segment} />}
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Root>
    );
    const { unmount } = render(view);
    expect(ref.current?.className).toContain(
      dateInputRecipe({ size: 'sm', variant: 'subtle' }).root,
    );
    expect(PublicDateInput.Root).toBe(DateInput.Root);
    unmount();
    const c = document.createElement('div');
    c.innerHTML = renderToString(<Fixture />);
    document.body.append(c);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const root = hydrateRoot(c, <Fixture />);
    await act(async () => Promise.resolve());
    expect(
      spy.mock.calls
        .flat()
        .some((v) => typeof v === 'string' && v.toLowerCase().includes('hydration')),
    ).toBe(false);
    await act(async () => root.unmount());
    spy.mockRestore();
    c.remove();
  });
  it('guards styled parts outside Root', () => {
    expect(() => render(<DateInput.Segment segment={{} as never} />)).toThrow(
      'DateInput compound components must be used within DateInput.Root or DateInput.RootProvider.',
    );
  });
});
