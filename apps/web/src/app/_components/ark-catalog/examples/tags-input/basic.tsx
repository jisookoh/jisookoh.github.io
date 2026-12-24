'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { TagsInput } from '@repo/ui/tags-input';
import { XIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  label = '태그',
}: ExampleOptions = {}) {
  return (
    <TagsInput.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
      defaultValue={['React', 'Panda CSS']}
    >
      <TagsInput.Context>
        {(tagsInput) => (
          <>
            <TagsInput.Label>{label}</TagsInput.Label>
            <TagsInput.Control>
              {tagsInput.value.map((value, index) => (
                <TagsInput.Item key={index} index={index} value={value}>
                  <TagsInput.ItemPreview>
                    <TagsInput.ItemText>{value}</TagsInput.ItemText>
                    <TagsInput.ItemDeleteTrigger aria-label={`${value} 삭제`}>
                      <XIcon />
                    </TagsInput.ItemDeleteTrigger>
                  </TagsInput.ItemPreview>
                  <TagsInput.ItemInput />
                </TagsInput.Item>
              ))}
              <TagsInput.Input placeholder="태그 추가" />
              <TagsInput.ClearTrigger aria-label="전체 삭제">
                <XIcon />
              </TagsInput.ClearTrigger>
            </TagsInput.Control>
          </>
        )}
      </TagsInput.Context>
      <TagsInput.HiddenInput />
    </TagsInput.Root>
  );
}
