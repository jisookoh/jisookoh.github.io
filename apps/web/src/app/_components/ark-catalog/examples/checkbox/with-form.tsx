'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Checkbox } from '@repo/ui/checkbox';
import { CheckIcon } from '@repo/ui/icons';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import button from '../../styles/button';
export const WithForm = () => (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      showInteractionResult('체크박스', `약관: ${formData.has('terms') ? '동의' : '미동의'}`);
    }}
    className={css({
      display: '[flex]',
      flexDirection: '[column]',
      gap: '[1rem]',
      alignItems: '[flex-start]',
    } as SystemStyleObject)}
  >
    <Checkbox.Root name="terms" value="accepted">
      <Checkbox.Control>
        <Checkbox.Indicator>
          <CheckIcon />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>이용약관에 동의합니다.</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
    <button className={button.Root} data-variant="solid" type="submit">
      제출
    </button>
  </form>
);
