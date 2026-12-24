'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Editable } from '@repo/ui/editable';
import { PencilIcon } from '@repo/ui/icons';
import styles from '../../styles/editable';
export const Context = () => (
  <Editable.Root placeholder="텍스트 입력" defaultValue="Hello World">
    <Editable.Label>레이블</Editable.Label>
    <Editable.Area>
      <Editable.Input />
      <Editable.Preview />
    </Editable.Area>
    <Editable.Context>
      {(editable) =>
        editable.editing ? (
          <span className={styles.HelperText}>Enter로 저장, Esc로 취소</span>
        ) : (
          <Editable.Control>
            <Editable.EditTrigger>
              <PencilIcon />
            </Editable.EditTrigger>
          </Editable.Control>
        )
      }
    </Editable.Context>
  </Editable.Root>
);
