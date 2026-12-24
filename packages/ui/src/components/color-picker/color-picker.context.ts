'use client';

import { createComponentStyleContext } from '../../internal';
import { colorPickerRecipe } from './color-picker.recipe';

const styleContext = createComponentStyleContext<ReturnType<typeof colorPickerRecipe>>({
  componentName: 'ColorPicker',
});

export const ColorPickerStyleProvider = styleContext.Provider;
export const useColorPickerStyles = styleContext.useStyles;
