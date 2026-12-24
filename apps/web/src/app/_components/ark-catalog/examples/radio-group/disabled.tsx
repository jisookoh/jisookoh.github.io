'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { RadioGroup } from '@repo/ui/radio-group';
export const Disabled = () => {
  const frameworks = ['React', 'Solid', 'Vue'];
  return (
    <RadioGroup.Root defaultValue="React" disabled>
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
