'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { css, cx } from '@repo/styled-system/css';
import type { SystemStyleObject } from '@repo/styled-system/types';
import { Select, createListCollection } from '@repo/ui/select';
import { ChevronsUpDownIcon, XIcon } from '@repo/ui/icons';
import { Controller, type SubmitHandler, useForm } from 'react-hook-form';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import button from '../../styles/button';
import styles from '../../styles/select';
interface Inputs {
  framework: string;
}
export const FormLibrary = () => {
  const { control, handleSubmit } = useForm<Inputs>({
    defaultValues: { framework: 'React' },
  });
  const collection = createListCollection({
    items: ['React', 'Solid', 'Vue', 'Svelte'],
  });
  const onSubmit: SubmitHandler<Inputs> = (data) => {
    showInteractionResult('Select form', `제출한 값: ${data.framework || '없음'}`);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="framework"
        control={control}
        render={({ field }) => (
          <Select.Root
            collection={collection}
            value={field.value ? [field.value] : []}
            onValueChange={(e) => field.onChange(e.value[0])}
            name={field.name}
            onInteractOutside={() => field.onBlur()}
          >
            <Select.Label>프레임워크</Select.Label>
            <Select.HiddenSelect />
            <Select.Control>
              <Select.Trigger>
                <Select.ValueText placeholder="프레임워크 선택" />
              </Select.Trigger>
              <div className={styles.Indicators}>
                <Select.ClearTrigger>
                  <XIcon />
                </Select.ClearTrigger>
                <Select.Indicator>
                  <ChevronsUpDownIcon />
                </Select.Indicator>
              </div>
            </Select.Control>
            <Select.Positioner>
              <Select.Content>
                <Select.ItemGroup>
                  <Select.ItemGroupLabel>
                    프레임워크
                  </Select.ItemGroupLabel>
                  {collection.items.map((item) => (
                    <Select.Item key={item} item={item}>
                      <Select.ItemText>{item}</Select.ItemText>
                      <Select.ItemIndicator>
                        ✓
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
                </Select.ItemGroup>
              </Select.Content>
            </Select.Positioner>
          </Select.Root>
        )}
      />

      <button
        type="submit"
        className={cx(
          button.Root,
          css({
            marginTop: '[1rem]',
          } as SystemStyleObject),
        )}
      >
        제출
      </button>
    </form>
  );
};
