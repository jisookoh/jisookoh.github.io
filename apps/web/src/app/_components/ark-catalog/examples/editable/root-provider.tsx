'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Editable, useEditable } from '@repo/ui/editable';
import { PencilIcon } from '@repo/ui/icons';
export const RootProvider = () => {
  const editable = useEditable({ defaultValue: 'Hello World' });
  return (
    <Editable.RootProvider value={editable}>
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
    </Editable.RootProvider>
  );
};
