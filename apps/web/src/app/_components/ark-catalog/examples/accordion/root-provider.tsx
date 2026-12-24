'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Accordion, useAccordion } from '@repo/ui/accordion';
import { ChevronDownIcon } from '@repo/ui/icons';
import styles from '../../styles/accordion';
export const RootProvider = () => {
  const accordion = useAccordion({
    multiple: true,
    defaultValue: ['ark-ui'],
  });
  return (
    <div className="stack">
      <output>값: {JSON.stringify(accordion.value)}</output>

      <Accordion.RootProvider value={accordion}>
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>
                <ChevronDownIcon />
              </Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent>
              <div className={styles.ItemBody}>{item.content}</div>
            </Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion.RootProvider>
    </div>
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
