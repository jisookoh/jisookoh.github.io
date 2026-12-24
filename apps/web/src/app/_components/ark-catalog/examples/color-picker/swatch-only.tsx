'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ColorPicker, parseColor } from '@repo/ui/color-picker';
import { CheckIcon } from '@repo/ui/icons';
const swatches = ['red', 'pink', 'orange', 'purple'];
export const SwatchOnly = () => {
  return (
    <ColorPicker.Root inline defaultValue={parseColor('#eb5e41')}>
      <output>
        선택한 색상: <ColorPicker.ValueText />
      </output>
      <ColorPicker.SwatchGroup>
        {swatches.map((color) => (
          <ColorPicker.SwatchTrigger key={color} value={color}>
            <ColorPicker.Swatch value={color}>
              <ColorPicker.SwatchIndicator>
                <CheckIcon />
              </ColorPicker.SwatchIndicator>
            </ColorPicker.Swatch>
          </ColorPicker.SwatchTrigger>
        ))}
      </ColorPicker.SwatchGroup>
    </ColorPicker.Root>
  );
};
