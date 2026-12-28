'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ScrollArea } from '@repo/ui/scroll-area';
import styles from '../../styles/scroll-area';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
}: ExampleOptions = {}) {
  return (
    <ScrollArea.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
    >
      <ScrollArea.Viewport aria-label="스크롤 가능한 콘텐츠 미리보기">
        <ScrollArea.Content>
          <p className={styles.Paragraph}>
            {'이 영역에는 화면에 한 번에 표시할 수 있는 양보다 긴 글이 들어 있습니다. 마우스 휠이나 트랙패드를 사용해 글의 다음 부분을 읽어 보세요. 키보드로 이동할 때는 먼저 이 영역에 초점을 맞춘 다음 방향키를 누르세요. '.repeat(5)}
          </p>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}
