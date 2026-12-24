'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Collapsible } from '@repo/ui/collapsible';
import { ChevronRightIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  disabled = false,
  defaultOpen = false,
}: ExampleOptions = {}) {
  return (
    <Collapsible.Root
      size={size}
      variant={variant === 'plain' ? 'plain' : 'outline'}
      disabled={disabled}
      defaultOpen={defaultOpen}
    >
      <Collapsible.Trigger>
        Ark UI란 무엇인가요?
        <Collapsible.Indicator>
          <ChevronRightIcon />
        </Collapsible.Indicator>
      </Collapsible.Trigger>
      <Collapsible.Content>
        <div>Ark UI는 접근성 높은 웹 앱을 만드는 헤드리스 컴포넌트 라이브러리입니다.</div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}
