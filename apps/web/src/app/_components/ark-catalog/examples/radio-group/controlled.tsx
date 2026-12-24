'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { RadioGroup } from '@repo/ui/radio-group';
import { useState } from 'react';
export const Controlled = () => {
  const frameworks = ['React', 'Solid', 'Vue'];
  const [value, setValue] = useState<string | null>(null);
  return (
    <RadioGroup.Root value={value} onValueChange={(e) => setValue(e.value)}>
      <RadioGroup.Label>프레임워크</RadioGroup.Label>
      {frameworks.map((framework) => (
        <RadioGroup.Item key={framework} value={framework}>
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{framework}</RadioGroup.ItemText>
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
};
