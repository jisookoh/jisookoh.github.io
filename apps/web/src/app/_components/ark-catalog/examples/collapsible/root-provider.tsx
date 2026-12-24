'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Collapsible, useCollapsible } from '@repo/ui/collapsible';
import { ChevronRightIcon } from '@repo/ui/icons';
import styles from '../../styles/collapsible';
export const RootProvider = () => {
  const collapsible = useCollapsible();
  return (
    <div className="stack">
      <output>
        접기 가능: {String(collapsible.open)}, 표시 상태: {String(collapsible.visible)}
      </output>
      <Collapsible.RootProvider value={collapsible}>
        <Collapsible.Trigger>
          패널 열기·닫기
          <Collapsible.Indicator>
            <ChevronRightIcon />
          </Collapsible.Indicator>
        </Collapsible.Trigger>
        <Collapsible.Content>
          <div className={styles.Body}>
            위 버튼은 useCollapsible을 사용해 이 패널을 열고 닫습니다.
          </div>
        </Collapsible.Content>
      </Collapsible.RootProvider>
    </div>
  );
};
