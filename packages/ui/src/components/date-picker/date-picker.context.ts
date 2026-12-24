'use client';

import { createComponentStyleContext } from '../../internal';
import { datePickerRecipe } from './date-picker.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof datePickerRecipe>>({
  componentName: 'DatePicker',
});

export const DatePickerStyleProvider = styleContext.Provider;
export const useDatePickerStyles = styleContext.useStyles;
