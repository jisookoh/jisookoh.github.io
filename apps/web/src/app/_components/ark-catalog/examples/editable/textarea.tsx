'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Editable } from '@repo/ui/editable';
import styles from '../../styles/editable';
export const Textarea = () => (
  <Editable.Root
    placeholder="설명 입력…"
    defaultValue="Ark UI is a headless component library for building reusable, scalable design systems."
    activationMode="dblclick"
  >
    <Editable.Label>설명</Editable.Label>
    <Editable.Area>
      <Editable.Input asChild>
        <textarea />
      </Editable.Input>
      <Editable.Preview />
    </Editable.Area>
    <div className={styles.HelperText}>Cmd + Enter로 저장</div>
  </Editable.Root>
);
