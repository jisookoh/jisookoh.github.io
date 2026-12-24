'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Field } from '@repo/ui/field';
import { NumberInput } from '@repo/ui/number-input';
import { ChevronDownIcon, ChevronUpIcon } from '@repo/ui/icons';
import styles from '../../styles/number-input';
export const WithField = () => (
  <Field.Root>
    <NumberInput.Root>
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
    <Field.HelperText>추가 안내</Field.HelperText>
    <Field.ErrorText>입력값을 확인해 주세요.</Field.ErrorText>
  </Field.Root>
);
