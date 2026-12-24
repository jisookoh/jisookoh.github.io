'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { TagsInput } from '@repo/ui/tags-input';
import { XIcon } from '@repo/ui/icons';
const DELIMITER_PATTERN = /[,;\s]/;
export const Delimiter = () => {
  return (
    <TagsInput.Root delimiter={DELIMITER_PATTERN}>
      <TagsInput.Context>
        {(tagsInput) => (
          <>
            <TagsInput.Label>
              프레임워크 (쉼표, 세미콜론 또는 Enter로 추가)
            </TagsInput.Label>
            <TagsInput.Control>
              {tagsInput.value.map((value, index) => (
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
              <TagsInput.Input placeholder="태그 추가" />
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
