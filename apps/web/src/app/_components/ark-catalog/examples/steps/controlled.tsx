'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Steps } from '@repo/ui/steps';
import { useState } from 'react';
import styles from '../../styles/steps';
const items = [
  { value: 'first', title: '첫 번째', description: '연락처' },
  { value: 'second', title: '두 번째', description: '날짜와 시간' },
  { value: 'third', title: '세 번째', description: '객실 선택' },
];
export const Controlled = () => {
  const [step, setStep] = useState(0);
  return (
    <div className="stack">
      <output>현재 단계: {step + 1}</output>

      <Steps.Root
        count={items.length}
        step={step}
        onStepChange={(details) => setStep(details.step)}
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

        <div className={styles.Actions}>
          <Steps.PrevTrigger>이전</Steps.PrevTrigger>
          <Steps.NextTrigger data-variant="solid">
            다음
          </Steps.NextTrigger>
        </div>
      </Steps.Root>
    </div>
  );
};
