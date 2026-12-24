'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { TagsInput } from '@repo/ui/tags-input';
import { XIcon } from '@repo/ui/icons';
import { useState } from 'react';
import button from '../../styles/button';
export const ControlledInputValue = () => {
  const [inputValue, setInputValue] = useState('');
  return (
    <div className="stack">
      <div
        className={css({
          display: '[flex]',
          gap: '[8px]',
          alignItems: '[center]',
        } as SystemStyleObject)}
      >
        <button className={button.Root} type="button" onClick={() => setInputValue('React')}>
          React로 설정
        </button>
        <button className={button.Root} type="button" onClick={() => setInputValue('')}>
          입력 지우기
        </button>
        <span
          className={css({
            fontSize: '[14px]',
          } as SystemStyleObject)}
        >
          현재 값: &quot;{inputValue}&quot;
        </span>
      </div>

      <TagsInput.Root
        inputValue={inputValue}
        onInputValueChange={(details) => setInputValue(details.inputValue)}
      >
        <TagsInput.Context>
          {(tagsInput) => (
            <>
              <TagsInput.Label>프레임워크</TagsInput.Label>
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
    </div>
  );
};
