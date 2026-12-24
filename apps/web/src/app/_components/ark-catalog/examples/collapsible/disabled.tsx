'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Collapsible } from '@repo/ui/collapsible';
import { ChevronRightIcon } from '@repo/ui/icons';
import styles from '../../styles/collapsible';
export const Disabled = () => (
  <Collapsible.Root disabled>
    <Collapsible.Trigger>
      시스템 요구 사항
      <Collapsible.Indicator>
        <ChevronRightIcon />
      </Collapsible.Indicator>
    </Collapsible.Trigger>
    <Collapsible.Content>
      <div className={styles.Body}>현재 사용할 수 없는 영역입니다.</div>
    </Collapsible.Content>
  </Collapsible.Root>
);
