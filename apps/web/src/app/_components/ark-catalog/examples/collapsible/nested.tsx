'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Collapsible } from '@repo/ui/collapsible';
import { ChevronRightIcon } from '@repo/ui/icons';
import styles from '../../styles/collapsible';
export const Nested = () => (
  <Collapsible.Root>
    <Collapsible.Trigger>
      시작하기
      <Collapsible.Indicator>
        <ChevronRightIcon />
      </Collapsible.Indicator>
    </Collapsible.Trigger>
    <Collapsible.Content>
      <div className={styles.Body}>
        <p>Ark UI 문서입니다. 다음 주제를 살펴보세요.</p>

        <Collapsible.Root>
          <Collapsible.Trigger>
            설치
            <Collapsible.Indicator>
              <ChevronRightIcon />
            </Collapsible.Indicator>
          </Collapsible.Trigger>
          <Collapsible.Content>
            <div className={styles.Body}>
              <p>패키지 관리자로 Ark UI를 설치하세요.</p>
              <code>npm install @ark-ui/react</code>
            </div>
          </Collapsible.Content>
        </Collapsible.Root>

        <Collapsible.Root>
          <Collapsible.Trigger>
            스타일
            <Collapsible.Indicator>
              <ChevronRightIcon />
            </Collapsible.Indicator>
          </Collapsible.Trigger>
          <Collapsible.Content>
            <div className={styles.Body}>
              <p>Ark UI 컴포넌트는 원하는 스타일을 직접 적용할 수 있습니다.</p>
            </div>
          </Collapsible.Content>
        </Collapsible.Root>
      </div>
    </Collapsible.Content>
  </Collapsible.Root>
);
