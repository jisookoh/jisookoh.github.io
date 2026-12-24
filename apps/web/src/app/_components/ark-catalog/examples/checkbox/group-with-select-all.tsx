'use client';
import type { CheckboxRootProps } from '@repo/ui/checkbox';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Checkbox } from '@repo/ui/checkbox';
import { CheckIcon, MinusIcon } from '@repo/ui/icons';
import { useState } from 'react';
import styles from '../../styles/checkbox';
const CheckboxItem = (props: CheckboxRootProps) => {
  return (
    <Checkbox.Root {...props}>
      <Checkbox.Control>
        <Checkbox.Indicator>
          <CheckIcon />
        </Checkbox.Indicator>
        <Checkbox.Indicator indeterminate>
          <MinusIcon />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>{props.children}</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  );
};
export const GroupWithSelectAll = () => {
  const [value, setValue] = useState<string[]>([]);
  const handleSelectAll = (checked: boolean) => {
    setValue(checked ? items.map((item) => item.value) : []);
  };
  const allSelected = value.length === items.length;
  const indeterminate = value.length > 0 && value.length < items.length;
  return (
    <div
      className={css({
        display: '[flex]',
        flexDirection: '[column]',
        gap: '[10]',
      } as SystemStyleObject)}
    >
      <output>선택 항목: {JSON.stringify(value)}</output>

      <CheckboxItem
        value="all"
        checked={indeterminate ? 'indeterminate' : allSelected}
        onCheckedChange={(e) => handleSelectAll(!!e.checked)}
      >
        JSX 프레임워크
      </CheckboxItem>

      <Checkbox.Group
        value={value}
        name="framework"
        onValueChange={setValue}
        className={cx(
          styles.Group,
          css({
            marginInlineStart: '[1rem]',
          } as SystemStyleObject),
        )}
      >
        {items.map((item) => (
          <CheckboxItem value={item.value} key={item.value}>
            {item.label}
          </CheckboxItem>
        ))}
      </Checkbox.Group>
    </div>
  );
};
const items = [
  { label: 'React', value: 'react' },
  { label: 'Solid', value: 'solid' },
  { label: 'Vue', value: 'vue' },
];
