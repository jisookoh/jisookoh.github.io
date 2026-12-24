'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { CalendarDateTime, DateFormatter, getLocalTimeZone } from '@internationalized/date';
import { DatePicker, type DatePickerValueChangeDetails } from '@repo/ui/date-picker';
import { Portal } from '@ark-ui/react/portal';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
import styles from '../../styles/date-picker';
const formatter = new DateFormatter('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});
export const WithTime = () => {
  const [value, setValue] = useState<CalendarDateTime[]>([
    new CalendarDateTime(2025, 1, 29, 14, 30),
  ]);
  const timeValue = value[0]
    ? `${String(value[0].hour).padStart(2, '0')}:${String(value[0].minute).padStart(2, '0')}`
    : '';
  const onTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.currentTarget.value) return;
    const [hours, minutes] = e.currentTarget.value.split(':').map(Number);
    if (
      hours === undefined ||
      minutes === undefined ||
      !Number.isFinite(hours) ||
      !Number.isFinite(minutes)
    )
      return;
    setValue((prev) => {
      const current = prev[0] ?? new CalendarDateTime(2025, 1, 1, 0, 0);
      return [current.set({ hour: hours, minute: minutes })];
    });
  };
  const onDateChange = (details: DatePickerValueChangeDetails) => {
    const newDate = details.value[0];
    if (!newDate) return setValue([]);
    const prevTime = value[0] ?? { hour: 0, minute: 0 };
    setValue([
      new CalendarDateTime(
        newDate.year,
        newDate.month,
        newDate.day,
        prevTime.hour,
        prevTime.minute,
      ),
    ]);
  };
  return (
    <DatePicker.Root
      value={value}
      onValueChange={onDateChange}
      closeOnSelect={false}
    >
      <DatePicker.Label>날짜와 시간</DatePicker.Label>
      <DatePicker.Control>
        <DatePicker.Trigger
          className={cx(
            button.Root,
            css({
              width: '[100%]',
              justifyContent: '[space-between]',
            } as SystemStyleObject),
          )}
        >
          {value[0]
            ? formatter.format(value[0].toDate(getLocalTimeZone()))
            : 'Select date and time'}
          <CalendarIcon />
        </DatePicker.Trigger>
      </DatePicker.Control>
      <Portal>
        <DatePicker.Positioner>
          <DatePicker.Content>
            <DatePicker.View view="day">
              <DatePicker.Context>
                {(datePicker) => (
                  <>
                    <DatePicker.ViewControl>
                      <DatePicker.PrevTrigger>
                        <ChevronLeftIcon />
                      </DatePicker.PrevTrigger>
                      <DatePicker.ViewTrigger>
                        <DatePicker.RangeText />
                      </DatePicker.ViewTrigger>
                      <DatePicker.NextTrigger>
                        <ChevronRightIcon />
                      </DatePicker.NextTrigger>
                    </DatePicker.ViewControl>
                    <DatePicker.Table>
                      <DatePicker.TableHead>
                        <DatePicker.TableRow>
                          {datePicker.weekDays.map((weekDay, id) => (
                            <DatePicker.TableHeader key={id}>
                              {weekDay.short}
                            </DatePicker.TableHeader>
                          ))}
                        </DatePicker.TableRow>
                      </DatePicker.TableHead>
                      <DatePicker.TableBody>
                        {datePicker.weeks.map((week, id) => (
                          <DatePicker.TableRow key={id}>
                            {week.map((day, id) => (
                              <DatePicker.TableCell
                                key={id}
                                value={day}
                              >
                                <DatePicker.TableCellTrigger>
                                  {day.day}
                                </DatePicker.TableCellTrigger>
                              </DatePicker.TableCell>
                            ))}
                          </DatePicker.TableRow>
                        ))}
                      </DatePicker.TableBody>
                    </DatePicker.Table>
                    <input
                      type="time"
                      aria-label="선택 시간"
                      value={timeValue}
                      onChange={onTimeChange}
                      className={styles.TimeInput}
                    />
                  </>
                )}
              </DatePicker.Context>
            </DatePicker.View>
          </DatePicker.Content>
        </DatePicker.Positioner>
      </Portal>
    </DatePicker.Root>
  );
};
