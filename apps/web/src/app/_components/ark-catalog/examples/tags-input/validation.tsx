'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { TagsInput } from '@repo/ui/tags-input';
import { XIcon } from '@repo/ui/icons';
const TAG_PATTERN = /^[a-zA-Z0-9-]+$/;
const validateTag = ({ value, inputValue }: { value: string[]; inputValue: string }) =>
  !!inputValue?.trim() &&
  !value.includes(inputValue) &&
  inputValue.length >= 3 &&
  TAG_PATTERN.test(inputValue);
export const Validation = () => {
  return (
    <TagsInput.Root validate={validateTag}>
      <TagsInput.Context>
        {(tagsInput) => (
          <>
            <TagsInput.Label>
              프레임워크 (영문과 숫자 3자 이상)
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
