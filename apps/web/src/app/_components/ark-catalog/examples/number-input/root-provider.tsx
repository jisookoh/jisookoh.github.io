'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { NumberInput, useNumberInput } from '@repo/ui/number-input';
import { ChevronDownIcon, ChevronUpIcon } from '@repo/ui/icons';
import styles from '../../styles/number-input';
export const RootProvider = () => {
  const numberInput = useNumberInput();
  return (
    <div className="stack">
      <output>숫자 값: {numberInput.valueAsNumber}</output>
      <NumberInput.RootProvider value={numberInput}>
        <NumberInput.Label>수량</NumberInput.Label>
        <NumberInput.Control>
          <NumberInput.Input />
          <div className={styles.TriggerGroup}>
            <NumberInput.IncrementTrigger>
              <ChevronUpIcon />
            </NumberInput.IncrementTrigger>
            <NumberInput.DecrementTrigger>
              <ChevronDownIcon />
            </NumberInput.DecrementTrigger>
          </div>
        </NumberInput.Control>
      </NumberInput.RootProvider>
    </div>
  );
};
