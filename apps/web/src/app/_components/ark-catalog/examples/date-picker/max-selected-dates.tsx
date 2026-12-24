'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { DatePicker } from '@repo/ui/date-picker';
import { ChevronLeftIcon, ChevronRightIcon } from '@repo/ui/icons';
import styles from '../../styles/date-picker';
export const MaxSelectedDates = () => {
  return (
    <DatePicker.Root selectionMode="multiple" maxSelectedDates={3} inline>
      <div className={styles.Content}>
        <DatePicker.View view="day">
          <DatePicker.Context>
            {(datePicker) => (
              <>
                <DatePicker.ViewControl>
                  <DatePicker.PrevTrigger>
                    <ChevronLeftIcon />
                  </DatePicker.PrevTrigger>
                  <DatePicker.RangeText />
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
                          <DatePicker.TableCell key={id} value={day}>
                            <DatePicker.TableCellTrigger>
                              {day.day}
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
      </div>
    </DatePicker.Root>
  );
};
