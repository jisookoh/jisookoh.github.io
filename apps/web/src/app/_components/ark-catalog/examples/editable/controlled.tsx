'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Editable } from '@repo/ui/editable';
import { PencilIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const Controlled = () => {
  const [value, setValue] = useState('Hello World');
  return (
    <Editable.Root
      placeholder="텍스트 입력"
      value={value}
      onValueChange={(e) => setValue(e.value)}
    >
      <Editable.Label>레이블</Editable.Label>
      <Editable.Area>
        <Editable.Input />
        <Editable.Preview />
      </Editable.Area>
      <Editable.Control>
        <Editable.EditTrigger>
          <PencilIcon />
        </Editable.EditTrigger>
      </Editable.Control>
    </Editable.Root>
  );
};
