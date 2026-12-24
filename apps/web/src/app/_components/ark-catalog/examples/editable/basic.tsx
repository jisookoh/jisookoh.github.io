'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Editable } from '@repo/ui/editable';
import { PencilIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  disabled = false,
  readOnly = false,
  autoFocus = false,
  label = '제목',
}: ExampleOptions = {}) {
  return (
    <Editable.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      disabled={disabled}
      readOnly={readOnly}
      autoFocus={autoFocus}
      placeholder="텍스트 입력"
      defaultValue="Hello World"
    >
      <Editable.Label>{label}</Editable.Label>
      <Editable.Area>
        <Editable.Input />
        <Editable.Preview />
      </Editable.Area>
      <Editable.Control>
        <Editable.EditTrigger aria-label="편집">
          <PencilIcon />
        </Editable.EditTrigger>
      </Editable.Control>
    </Editable.Root>
  );
}
