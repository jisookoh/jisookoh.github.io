import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { DatePicker as PublicDatePicker } from '@repo/ui';

import { ChevronLeft, ChevronRight } from '../../icons';
import { DatePicker, datePickerRecipe, parseDate } from './index';
import type { DateValue } from './index';
function Calendar() {
  return (
    <DatePicker.Context>
      {(api) => (
        <DatePicker.View view="day">
          <DatePicker.ViewControl>
            <DatePicker.PrevTrigger aria-label="Previous">
              <ChevronLeft aria-hidden />
            </DatePicker.PrevTrigger>
            <DatePicker.ViewTrigger>
              <DatePicker.RangeText />
            </DatePicker.ViewTrigger>
            <DatePicker.NextTrigger aria-label="Next">
              <ChevronRight aria-hidden />
            </DatePicker.NextTrigger>
          </DatePicker.ViewControl>
          <DatePicker.Table columns={7}>
            <DatePicker.TableHead>
              <DatePicker.TableRow>
                {api.weekDays.map((day) => (
                  <DatePicker.TableHeader key={day.short}>{day.short}</DatePicker.TableHeader>
                ))}
              </DatePicker.TableRow>
            </DatePicker.TableHead>
            <DatePicker.TableBody>
              {api.weeks.map((week, index) => (
                <DatePicker.TableRow key={index}>
                  {week.map((day) => (
                    <DatePicker.TableCell key={day.toString()} value={day}>
                      <DatePicker.TableCellTrigger>{day.day}</DatePicker.TableCellTrigger>
                    </DatePicker.TableCell>
                  ))}
                </DatePicker.TableRow>
              ))}
            </DatePicker.TableBody>
          </DatePicker.Table>
        </DatePicker.View>
      )}
    </DatePicker.Context>
  );
}
function Fixture({
  open,
  onOpenChange,
  value,
  onValueChange,
  disabled,
  readOnly,
  invalid,
  portal,
}: {
  open?: boolean;
  onOpenChange?: (d: { open: boolean }) => void;
  value?: DateValue[];
  onValueChange?: (d: { value: DateValue[] }) => void;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  portal?: React.RefObject<HTMLElement | null>;
} = {}) {
  const layer = (
    <DatePicker.Positioner>
      <DatePicker.Content>
        <Calendar />
      </DatePicker.Content>
    </DatePicker.Positioner>
  );
  return (
    <DatePicker.Root
      locale="en-US"
      defaultValue={value ? undefined : [parseDate('2026-07-30')]}
      value={value}
      onValueChange={onValueChange}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      readOnly={readOnly}
      invalid={invalid}
    >
      <DatePicker.Label>Settlement date</DatePicker.Label>
      <DatePicker.Control>
        <DatePicker.Input name="settlement" />
        <DatePicker.Trigger>Open calendar</DatePicker.Trigger>
      </DatePicker.Control>
      <DatePicker.Portal container={portal}>{layer}</DatePicker.Portal>
    </DatePicker.Root>
  );
}
describe('DatePicker', () => {
  it('opens by keyboard, navigates grid, dismisses outside and restores focus', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Fixture />
        <button type="button">Outside</button>
      </>,
    );
    const trigger = screen.getByRole('button', { name: 'Open calendar' });
    trigger.focus();
    await user.keyboard('{Enter}');
    await screen.findByRole('grid');
    const before = document
      .querySelector('[data-part=table-cell-trigger][data-focus]')
      ?.getAttribute('data-value');
    await user.keyboard('{ArrowRight}{Home}{End}{PageDown}');
    await waitFor(() =>
      expect(
        document
          .querySelector('[data-part=table-cell-trigger][data-focus]')
          ?.getAttribute('data-value'),
      ).not.toBe(before),
    );
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
    expect(document.activeElement).toBe(trigger);
    await user.keyboard('{Enter}');
    await screen.findByRole('grid');
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
  });
  it('supports controlled open/value and form input', async () => {
    const user = userEvent.setup();
    const openChange = vi.fn();
    const valueChange = vi.fn();
    render(
      <form>
        <Fixture
          open
          value={[parseDate('2026-07-30')]}
          onOpenChange={openChange}
          onValueChange={valueChange}
        />
      </form>,
    );
    expect(screen.getByRole('grid')).toBeTruthy();
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    const target = Array.from(
      document.querySelectorAll<HTMLElement>('[data-part=table-cell-trigger]'),
    ).find(
      (cell) =>
        !cell.hasAttribute('data-selected') && cell.getAttribute('aria-disabled') !== 'true',
    );
    expect(target).toBeTruthy();
    await user.click(target!);
    expect(valueChange).toHaveBeenCalled();
    expect((screen.getByLabelText('Settlement date') as HTMLInputElement).name).toBe('settlement');
  });
  it('preserves indexed form values in uncontrolled range mode', () => {
    const { container } = render(
      <form>
        <DatePicker.Root
          locale="en-US"
          selectionMode="range"
          defaultValue={[parseDate('2026-07-10'), parseDate('2026-07-12')]}
        >
          <DatePicker.Label>Settlement range</DatePicker.Label>
          <DatePicker.Control>
            <DatePicker.Input index={0} name="range-start" />
            <DatePicker.Input index={1} name="range-end" />
          </DatePicker.Control>
        </DatePicker.Root>
      </form>,
    );
    const form = container.querySelector('form');
    const data = new FormData(form!);
    expect(data.get('range-start')).toBe('07/10/2026');
    expect(data.get('range-end')).toBe('07/12/2026');
  });
  it('supports disabled invalid readonly, portal, ref and variants', () => {
    const portal = document.createElement('div');
    document.body.append(portal);
    const ref = createRef<HTMLDivElement>();
    const { rerender } = render(
      <DatePicker.Root ref={ref} locale="en-US" defaultOpen size="sm" variant="subtle">
        <DatePicker.Control>
          <DatePicker.Input />
          <DatePicker.Trigger>Open</DatePicker.Trigger>
        </DatePicker.Control>
        <DatePicker.Portal container={{ current: portal }}>
          <DatePicker.Positioner>
            <DatePicker.Content>
              <Calendar />
            </DatePicker.Content>
          </DatePicker.Positioner>
        </DatePicker.Portal>
      </DatePicker.Root>,
    );
    expect(portal.querySelector('[role=grid]')).toBeTruthy();
    expect(ref.current?.className).toContain(
      datePickerRecipe({ size: 'sm', variant: 'subtle' }).root,
    );
    expect(PublicDatePicker.Root).toBe(DatePicker.Root);
    rerender(<Fixture disabled invalid readOnly />);
    expect(
      (screen.getByRole('button', { name: 'Open calendar' }) as HTMLButtonElement).disabled,
    ).toBe(true);
    portal.remove();
  });
  it('SSR renders and closed markup hydrates', async () => {
    const view = <Fixture />;
    const html = renderToString(view);
    expect(html).toContain('data-scope=\"date-picker\"');
    const c = document.createElement('div');
    c.innerHTML = html;
    document.body.append(c);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const root = hydrateRoot(c, view);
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
    expect(() => render(<DatePicker.Content />)).toThrow(
      'DatePicker compound components must be used within DatePicker.Root or DatePicker.RootProvider.',
    );
  });
});
