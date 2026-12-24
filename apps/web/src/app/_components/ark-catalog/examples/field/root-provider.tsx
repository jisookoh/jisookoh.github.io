'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Field, useField } from '@repo/ui/field';
import { useState } from 'react';
import button from '../../styles/button';
export const RootProvider = () => {
  const [invalid, setInvalid] = useState(false);
  const field = useField({ invalid });
  return (
    <>
      <button
        onClick={() => setInvalid((prev) => !prev)}
        className={cx(
          button.Root,
          css({
            marginBottom: '[1rem]',
          } as SystemStyleObject),
        )}
      >
        오류 상태 전환
      </button>
      <Field.RootProvider value={field}>
        <Field.Label>레이블</Field.Label>
        <Field.Input />
        <Field.HelperText>추가 안내</Field.HelperText>
        <Field.ErrorText>입력값을 확인해 주세요.</Field.ErrorText>
      </Field.RootProvider>
    </>
  );
};
