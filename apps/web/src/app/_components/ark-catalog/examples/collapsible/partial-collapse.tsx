'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Collapsible } from '@repo/ui/collapsible';
import { ChevronRightIcon } from '@repo/ui/icons';
import styles from '../../styles/collapsible';
export const PartialCollapse = () => (
  <Collapsible.Root collapsedHeight="100px">
    <Collapsible.Trigger>
      더 보기
      <Collapsible.Indicator>
        <ChevronRightIcon />
      </Collapsible.Indicator>
    </Collapsible.Trigger>
    <Collapsible.Content>
      <div className={styles.Body}>
        <p>Ark UI는 접근성을 고려한 웹 인터페이스를 만들 수 있는 라이브러리입니다.</p>
        <p>Zag.js의 상태 머신으로 일관된 동작을 제공합니다.</p>
        <p>디자인 시스템을 만들 때 필요한 기본 요소를 조합할 수 있습니다.</p>
      </div>
    </Collapsible.Content>
  </Collapsible.Root>
);
