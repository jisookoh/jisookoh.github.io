'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { TagsInput } from '@repo/ui/tags-input';
import { XIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const Controlled = () => {
  const [value, setValue] = useState<string[]>(['React', 'Solid']);
  return (
    <TagsInput.Root
      value={value}
      onValueChange={(details) => setValue(details.value)}
    >
      <TagsInput.Context>
        {(api) => (
          <>
            <TagsInput.Label>프레임워크</TagsInput.Label>
            <TagsInput.Control>
              {api.value.map((value, index) => (
                <TagsInput.Item key={index} index={index} value={value}>
                  <TagsInput.ItemPreview>
                    <TagsInput.ItemText>{value}</TagsInput.ItemText>
                    <TagsInput.ItemDeleteTrigger>
                      <XIcon />
                    </TagsInput.ItemDeleteTrigger>
                  </TagsInput.ItemPreview>
                  <TagsInput.ItemInput />
                </TagsInput.Item>
              ))}
              <TagsInput.Input placeholder="프레임워크 추가" />
              <TagsInput.ClearTrigger>
                <XIcon />
              </TagsInput.ClearTrigger>
            </TagsInput.Control>
          </>
        )}
      </TagsInput.Context>
      <TagsInput.HiddenInput />
    </TagsInput.Root>
  );
};
