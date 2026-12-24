'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import { Button } from '@repo/ui/button';
import { Steps } from '@repo/ui/steps';
import type { ExampleOptions } from '../../options';

const items = [
  { value: 'first', title: '첫 번째', description: '연락처' },
  { value: 'second', title: '두 번째', description: '날짜와 시간' },
  { value: 'third', title: '세 번째', description: '객실 선택' },
];

export function Basic({
  size = 'md',
  variant = 'line',
  orientation = 'horizontal',
}: ExampleOptions = {}) {
  return (
    <Steps.Root
      size={size}
      variant={variant === 'enclosed' ? 'enclosed' : 'line'}
      orientation={orientation}
      count={items.length}
    >
      <Steps.List>
        {items.map((item, index) => (
          <Steps.Item key={index} index={index}>
            <Steps.Trigger>
              <Steps.Indicator>{index + 1}</Steps.Indicator>
              <span>{item.title}</span>
            </Steps.Trigger>
            <Steps.Separator />
          </Steps.Item>
        ))}
      </Steps.List>

      {items.map((item, index) => (
        <Steps.Content key={index} index={index}>
          {item.title} - {item.description}
        </Steps.Content>
      ))}

      <Steps.CompletedContent>
        모든 단계를 완료했습니다. 작성해 주셔서 감사합니다.
      </Steps.CompletedContent>

      <div className={css({ display: 'flex', gap: '2', mt: '3' })}>
        <Steps.PrevTrigger asChild>
          <Button size={size} visual="outline">
            이전
          </Button>
        </Steps.PrevTrigger>
        <Steps.NextTrigger asChild>
          <Button size={size}>다음</Button>
        </Steps.NextTrigger>
      </div>
    </Steps.Root>
  );
}
