'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Combobox, useCombobox, useListCollection } from '@repo/ui/combobox';
import { useFilter } from '@ark-ui/react/locale';
import { Portal } from '@ark-ui/react/portal';
import { TagsInput, useTagsInput } from '@repo/ui/tags-input';
import { CheckIcon, XIcon } from '@repo/ui/icons';
import { useId } from 'react';
export const WithCombobox = () => {
  const { contains } = useFilter({ sensitivity: 'base' });
  const { collection, filter } = useListCollection({
    initialItems: [
      'React',
      'Solid',
      'Vue',
      'Svelte',
      'Angular',
      'Preact',
      'Next.js',
      'Astro',
      'Nuxt',
    ],
    filter: contains,
  });
  const uid = useId();
  const tagsInput = useTagsInput({
    ids: { input: `input_${uid}`, control: `control_${uid}` },
  });
  const comboboxApi = useCombobox({
    ids: { input: `input_${uid}`, control: `control_${uid}` },
    collection,
    onInputValueChange(details) {
      filter(details.inputValue);
    },
    value: [],
    allowCustomValue: true,
    onValueChange: (details) => {
      if (details.value[0]) {
        tagsInput.addValue(details.value[0]);
      }
    },
    selectionBehavior: 'clear',
  });
  return (
    <Combobox.RootProvider value={comboboxApi}>
      <TagsInput.RootProvider value={tagsInput}>
        <TagsInput.Label>프레임워크</TagsInput.Label>
        <TagsInput.Control>
          {tagsInput.value.map((value, index) => (
            <TagsInput.Item key={index} index={index} value={value}>
              <TagsInput.ItemPreview>
                <TagsInput.ItemText>{value}</TagsInput.ItemText>
                <TagsInput.ItemDeleteTrigger>
                  <XIcon />
                </TagsInput.ItemDeleteTrigger>
              </TagsInput.ItemPreview>
              <TagsInput.ItemInput />
            </TagsInput.Item>
          ))}
          <Combobox.Input asChild>
            <TagsInput.Input placeholder="프레임워크 추가" />
          </Combobox.Input>
          <TagsInput.ClearTrigger>
            <XIcon />
          </TagsInput.ClearTrigger>
        </TagsInput.Control>
        <TagsInput.HiddenInput />
      </TagsInput.RootProvider>

      <Portal>
        <Combobox.Positioner>
          <Combobox.Content>
            <Combobox.Empty>
              일치하는 프레임워크가 없습니다.
            </Combobox.Empty>
            {collection.items.map((item) => (
              <Combobox.Item key={item} item={item}>
                <Combobox.ItemText>{item}</Combobox.ItemText>
                <Combobox.ItemIndicator>
                  <CheckIcon />
                </Combobox.ItemIndicator>
              </Combobox.Item>
            ))}
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.RootProvider>
  );
};
