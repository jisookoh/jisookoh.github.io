'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Accordion } from '@repo/ui/accordion';
import { ChevronDownIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

const items = [
  {
    value: 'ark-ui',
    title: 'Ark UI란 무엇인가요?',
    content: '접근성을 갖춘 웹 앱을 만드는 헤드리스 컴포넌트 라이브러리입니다.',
  },
  {
    value: 'getting-started',
    title: '어떻게 시작하나요?',
    content: '패키지를 설치한 뒤 필요한 컴포넌트를 불러오세요.',
  },
  {
    value: 'maintainers',
    title: '누가 관리하나요?',
    content: 'Chakra UI 팀이 Ark UI를 관리합니다.',
  },
];

export function Basic({
  size = 'md',
  variant = 'outline',
  orientation = 'vertical',
  collapsible = true,
  multiple = false,
  disabled = false,
}: ExampleOptions = {}) {
  return (
    <Accordion.Root
      size={size}
      variant={variant === 'plain' ? 'plain' : 'outline'}
      orientation={orientation}
      collapsible={collapsible}
      multiple={multiple}
      disabled={disabled}
      defaultValue={['ark-ui']}
    >
      {items.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.ItemTrigger>
            {item.title}
            <Accordion.ItemIndicator>
              <ChevronDownIcon />
            </Accordion.ItemIndicator>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <div>{item.content}</div>
          </Accordion.ItemContent>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
