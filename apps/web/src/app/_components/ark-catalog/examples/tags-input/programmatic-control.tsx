'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { TagsInput, useTagsInput } from '@repo/ui/tags-input';
import { XIcon } from '@repo/ui/icons';
import button from '../../styles/button';
export const ProgrammaticControl = () => {
  const tagsInput = useTagsInput();
  return (
    <div className="stack">
      <div
        className={css({
          display: '[flex]',
          gap: '[8px]',
        } as SystemStyleObject)}
      >
        <button className={button.Root} type="button" onClick={() => tagsInput.addValue('React')}>
          React 추가
        </button>
        <button className={button.Root} type="button" onClick={() => tagsInput.addValue('Solid')}>
          Solid 추가
        </button>
        <button
          className={button.Root}
          type="button"
          onClick={() => tagsInput.setValue(['Vue', 'Svelte'])}
        >
          Vue와 Svelte로 설정
        </button>
        <button className={button.Root} type="button" onClick={() => tagsInput.clearValue()}>
          모두 지우기
        </button>
      </div>

      <TagsInput.RootProvider value={tagsInput}>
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
      </TagsInput.RootProvider>
    </div>
  );
};
