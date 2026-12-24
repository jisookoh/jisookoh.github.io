'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Editable } from '@repo/ui/editable';
import { CheckIcon, PencilIcon, XIcon } from '@repo/ui/icons';
export const Controls = () => (
  <Editable.Root defaultValue="Click edit to start" selectOnFocus={false}>
    <Editable.Label>레이블</Editable.Label>
    <Editable.Area>
      <Editable.Input />
      <Editable.Preview />
    </Editable.Area>
    <Editable.Context>
      {(editable) => (
        <Editable.Control>
          {editable.editing ? (
            <>
              <Editable.SubmitTrigger>
                <CheckIcon />
              </Editable.SubmitTrigger>
              <Editable.CancelTrigger>
                <XIcon />
              </Editable.CancelTrigger>
            </>
          ) : (
            <Editable.EditTrigger>
              <PencilIcon />
            </Editable.EditTrigger>
          )}
        </Editable.Control>
      )}
    </Editable.Context>
  </Editable.Root>
);
