'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { NumberInput } from '@repo/ui/number-input';
import { ChevronDownIcon, ChevronUpIcon, ArrowLeftRightIcon } from '@repo/ui/icons';
import styles from '../../styles/number-input';
export const Scrubber = () => (
  <NumberInput.Root defaultValue="32">
    <NumberInput.Label>수량</NumberInput.Label>
    <NumberInput.Control>
      <NumberInput.Scrubber>
        <ArrowLeftRightIcon />
      </NumberInput.Scrubber>
      <NumberInput.Input data-has-scrubber />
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
