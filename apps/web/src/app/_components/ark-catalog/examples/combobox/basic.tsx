'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css } from '@repo/styled-system/css';
import type { ComboboxInputValueChangeDetails } from '@repo/ui/combobox';
import { Combobox, useListCollection } from '@repo/ui/combobox';
import { useFilter } from '@ark-ui/react/locale';
import { Portal } from '@ark-ui/react/portal';
import { CheckIcon, ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import type { ExampleOptions } from '../../options';

const multiControlClass = css({
  flexDirection: 'column',
  alignItems: 'stretch!',
  p: '0!',
});

const multiTagsClass = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '1.5',
  px: '2.5',
  pt: '2.5',
  pb: '1',
});

const multiInputRowClass = css({
  display: 'flex',
  alignItems: 'center',
  width: 'full',
});

const selectedTagClass = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '1',
  pl: '2.5',
  pr: '1',
  py: '0.5',
  borderRadius: 'full',
  bg: 'subtleSurface',
  borderColor: 'border',
  borderStyle: 'solid',
  borderWidth: '1px',
  color: 'text',
  fontSize: 'xs',
  fontWeight: 'medium',
  lineHeight: '[1.4]',
  whiteSpace: 'nowrap',
});

const tagRemoveClass = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  w: '[14px]',
  h: '[14px]',
  borderRadius: 'full',
  color: 'mutedText',
  cursor: 'pointer',
  _hover: { bg: 'neutral.200', _dark: { bg: 'neutral.700' }, color: 'text' },
  '& svg': { w: '[10px]', h: '[10px]' },
});

export function Basic({
  size = 'md',
  variant = 'outline',
  multiple = false,
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  label = '과일 검색',
}: ExampleOptions = {}) {
  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter } = useListCollection({
    initialItems: [
      { label: '사과', value: 'apple' },
      { label: '바나나', value: 'banana' },
      { label: '오렌지', value: 'orange' },
      { label: '망고', value: 'mango' },
      { label: '파인애플', value: 'pineapple' },
      { label: '딸기', value: 'strawberry' },
    ],
    filter: contains,
  });
  const handleInputChange = (details: ComboboxInputValueChangeDetails) => {
    filter(details.inputValue);
  };
  return (
    <Combobox.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      collection={collection}
      multiple={multiple}
      closeOnSelect={!multiple}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      invalid={invalid}
      onInputValueChange={handleInputChange}
    >
      <Combobox.Label>{label}</Combobox.Label>
      <Combobox.Control className={multiple ? multiControlClass : undefined}>
        {multiple ? (
          <>
            <Combobox.Context<{ label: string; value: string }>>
              {(combobox) =>
                combobox.selectedItems.length > 0 ? (
                  <div className={multiTagsClass}>
                    {combobox.selectedItems.map((item) => (
                      <span key={item.value} className={selectedTagClass}>
                        {item.label}
                        <button
                          type="button"
                          className={tagRemoveClass}
                          aria-label={`${item.label} 선택 해제`}
                          disabled={disabled || readOnly}
                          onClick={() => {
                            combobox.setValue(combobox.value.filter((v) => v !== item.value));
                          }}
                        >
                          <XIcon aria-hidden />
                        </button>
                      </span>
                    ))}
                  </div>
                ) : null
              }
            </Combobox.Context>
            <div className={multiInputRowClass}>
              <Combobox.Input placeholder="예시: 사과" />
              <Combobox.ClearTrigger aria-label="입력 지우기">
                <XIcon />
              </Combobox.ClearTrigger>
              <Combobox.Trigger aria-label="목록 열기">
                <ChevronsUpDownIcon />
              </Combobox.Trigger>
            </div>
          </>
        ) : (
          <>
            <Combobox.Input placeholder="예시: 사과" />
            <Combobox.ClearTrigger aria-label="입력 지우기">
              <XIcon />
            </Combobox.ClearTrigger>
            <Combobox.Trigger aria-label="목록 열기">
              <ChevronsUpDownIcon />
            </Combobox.Trigger>
          </>
        )}
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner>
          <Combobox.Content>
            {collection.items.map((item) => (
              <Combobox.Item key={item.value} item={item}>
                <Combobox.ItemText>{item.label}</Combobox.ItemText>
                <Combobox.ItemIndicator>
                  <CheckIcon />
                </Combobox.ItemIndicator>
              </Combobox.Item>
            ))}
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  );
}
