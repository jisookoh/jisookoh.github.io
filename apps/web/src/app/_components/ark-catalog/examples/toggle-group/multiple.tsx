'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ToggleGroup } from '@repo/ui/toggle-group';
import { BoldIcon, ItalicIcon, UnderlineIcon } from '@repo/ui/icons';
export const Multiple = () => {
  return (
    <ToggleGroup.Root defaultValue={['bold']} multiple>
      <ToggleGroup.Item value="bold" aria-label="굵게">
        <BoldIcon />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="italic" aria-label="기울임꼴">
        <ItalicIcon />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="underline" aria-label="밑줄">
        <UnderlineIcon />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  );
};
