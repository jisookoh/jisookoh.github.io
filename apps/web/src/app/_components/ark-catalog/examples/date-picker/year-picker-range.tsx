'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DatePicker } from '@repo/ui/date-picker';
import { Portal } from '@ark-ui/react/portal';
import { CalendarDate, type DateValue } from '@internationalized/date';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '@repo/ui/icons';
import styles from '../../styles/date-picker';
const format = (date: DateValue) => date.year.toString();
const parse = (string: string) => {
  const fullRegex = /^(\d{4})$/;
  const fullMatch = string.match(fullRegex);
  if (fullMatch) {
    const [, year] = fullMatch.map(Number);
    if (year === undefined || year < 1) return undefined;
    return new CalendarDate(year, 1, 1);
  }
};
export const YearPickerRange = () => {
  return (
    <DatePicker.Root
      selectionMode="range"
      defaultView="year"
      minView="year"
      format={format}
      parse={parse}
      placeholder="yyyy"
    >
      <DatePicker.Label>날짜</DatePicker.Label>
      <DatePicker.Control>
        <DatePicker.Input index={0} />
        <DatePicker.Input index={1} />
        <DatePicker.Trigger>
          <CalendarIcon />
        </DatePicker.Trigger>
        <DatePicker.ClearTrigger>지우기</DatePicker.ClearTrigger>
      </DatePicker.Control>
      <Portal>
        <DatePicker.Positioner>
          <DatePicker.Content>
            <DatePicker.View view="year">
              <DatePicker.Context>
                {(datePicker) => (
                  <>
                    <DatePicker.ViewControl>
                      <DatePicker.PrevTrigger>
                        <ChevronLeftIcon />
                      </DatePicker.PrevTrigger>
                      <span className={styles.ViewTrigger}>
                        {datePicker.getDecade().start} - {datePicker.getDecade().end}
                      </span>
                      <DatePicker.NextTrigger>
                        <ChevronRightIcon />
                      </DatePicker.NextTrigger>
                    </DatePicker.ViewControl>
                    <DatePicker.Table>
                      <DatePicker.TableBody>
                        {datePicker.getYearsGrid({ columns: 4 }).map((years, id) => (
                          <DatePicker.TableRow key={id}>
                            {years.map((year, id) => (
                              <DatePicker.TableCell
                                key={id}
                                value={year.value}
                              >
                                <DatePicker.TableCellTrigger
                                >
                                  {year.label}
                                </DatePicker.TableCellTrigger>
                              </DatePicker.TableCell>
                            ))}
                          </DatePicker.TableRow>
                        ))}
                      </DatePicker.TableBody>
                    </DatePicker.Table>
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
