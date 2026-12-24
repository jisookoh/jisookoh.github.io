'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Accordion } from '@repo/ui/accordion';
import styles from '../../styles/accordion';
export const ItemContext = () => {
  return (
    <Accordion.Root defaultValue={['ark-ui']}>
      {items.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.ItemTrigger>
            {item.title}
            <Accordion.ItemContext>
              {(context) => (
                <code
                  className={css({
                    display: '[inline-flex]',
                    gap: '[0.5rem]',
                    fontSize: '[0.75rem]',
                  } as SystemStyleObject)}
                >
                  {context.expanded && <span>펼친 항목</span>}
                  {context.focused && <span>초점 항목</span>}
                </code>
              )}
            </Accordion.ItemContext>
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <div className={styles.ItemBody}>{item.content}</div>
          </Accordion.ItemContent>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
};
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
