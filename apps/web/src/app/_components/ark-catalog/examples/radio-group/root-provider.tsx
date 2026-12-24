'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { RadioGroup, useRadioGroup } from '@repo/ui/radio-group';
import button from '../../styles/button';
export const RootProvider = () => {
  const frameworks = ['React', 'Solid', 'Vue'];
  const radioGroup = useRadioGroup({ defaultValue: 'React' });
  return (
    <div className="stack">
      <RadioGroup.RootProvider value={radioGroup}>
        <RadioGroup.Label>프레임워크</RadioGroup.Label>
        {frameworks.map((framework) => (
          <RadioGroup.Item key={framework} value={framework}>
            <RadioGroup.ItemControl />
            <RadioGroup.ItemText>{framework}</RadioGroup.ItemText>
            <RadioGroup.ItemHiddenInput />
          </RadioGroup.Item>
        ))}
      </RadioGroup.RootProvider>

      <button className={button.Root} onClick={() => radioGroup.setValue('Solid')}>
        Solid로 변경
      </button>
    </div>
  );
};
