'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { TagsInput } from '@repo/ui/tags-input';
import { XIcon } from '@repo/ui/icons';
export const SanitizeValue = () => (
  <TagsInput.Root sanitizeValue={(value) => value.trim().toLowerCase()}>
    <TagsInput.Context>
      {(tagsInput) => (
        <>
          <TagsInput.Label>이메일 주소</TagsInput.Label>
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
            <TagsInput.Input placeholder="이메일 추가" />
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
