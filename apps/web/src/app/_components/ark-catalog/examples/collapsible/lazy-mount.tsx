'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Collapsible } from '@repo/ui/collapsible';
import { ChevronRightIcon } from '@repo/ui/icons';
import styles from '../../styles/collapsible';
export const LazyMount = () => (
  <Collapsible.Root lazyMount unmountOnExit>
    <Collapsible.Trigger>
      세션 정보
      <Collapsible.Indicator>
        <ChevronRightIcon />
      </Collapsible.Indicator>
    </Collapsible.Trigger>
    <Collapsible.Content>
      <div className={styles.Body}>처음 열 때 내용을 불러오고 닫으면 제거합니다.</div>
    </Collapsible.Content>
  </Collapsible.Root>
);
