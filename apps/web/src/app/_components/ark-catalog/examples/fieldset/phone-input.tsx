'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Field } from '@repo/ui/field';
import { Fieldset } from '@repo/ui/fieldset';
import { Portal } from '@ark-ui/react/portal';
import { Select, createListCollection } from '@repo/ui/select';
import { ChevronsUpDownIcon } from '@repo/ui/icons';
import { useEffect, useRef } from 'react';
export const PhoneInput = () => {
  const extensions = createListCollection({
    items: [
      { label: '+1', value: '+1' },
      { label: '+44', value: '+44' },
      { label: '+49', value: '+49' },
      { label: '+41', value: '+41' },
    ],
  });
  const inputRef = useRef<HTMLInputElement | null>(null);
  const focusFrame = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (focusFrame.current !== null) cancelAnimationFrame(focusFrame.current);
    },
    [],
  );
  const focusInput = () => {
    if (focusFrame.current !== null) cancelAnimationFrame(focusFrame.current);
    focusFrame.current = requestAnimationFrame(() => {
      focusFrame.current = null;
      inputRef.current?.focus();
    });
  };
  return (
    <Fieldset.Root>
      <Fieldset.Legend onClick={focusInput}>
        휴대전화 번호
      </Fieldset.Legend>

      <div
        className={css({
          display: '[flex]',
          alignItems: '[flex-start]',
          gap: '[0.5rem]',
        } as SystemStyleObject)}
      >
        <Field.Root>
          <Select.Root
            collection={extensions}
            defaultValue={['+1']}
            onValueChange={focusInput}
          >
            <Select.Control>
              <Select.Trigger aria-label="국가 번호">
                <Select.ValueText placeholder="선택" />
                <ChevronsUpDownIcon />
              </Select.Trigger>
            </Select.Control>
            <Portal>
              <Select.Positioner>
                <Select.Content>
                  {extensions.items.map((item) => (
                    <Select.Item key={item.value} item={item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Positioner>
            </Portal>
            <Select.HiddenSelect aria-label="국가 번호" />
          </Select.Root>
        </Field.Root>

        <Field.Root>
          <Field.Input
            ref={inputRef}
            aria-label="전화번호"
            type="tel"
            autoComplete="tel-national"
          />
        </Field.Root>
      </div>
    </Fieldset.Root>
  );
};
