'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { NumberInput } from '@repo/ui/number-input';
import { ChevronDownIcon, ChevronUpIcon } from '@repo/ui/icons';
import styles from '../../styles/number-input';
export const FractionDigits = () => (
  <NumberInput.Root
    formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 3 }}
    defaultValue="1.00"
  >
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
  </NumberInput.Root>
);
