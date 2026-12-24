'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Portal } from '@ark-ui/react/portal';
import { ToggleGroup } from '@repo/ui/toggle-group';
import { Tooltip, useTooltip } from '@repo/ui/tooltip';
import { BoldIcon, ItalicIcon, UnderlineIcon } from '@repo/ui/icons';
import { useCallback, useId } from 'react';
const items = [
  { value: 'bold', label: '굵게', icon: <BoldIcon /> },
  { value: 'italic', label: '기울임꼴', icon: <ItalicIcon /> },
  { value: 'underline', label: '밑줄', icon: <UnderlineIcon /> },
];
export const WithTooltip = () => {
  const id = useId();
  const getTriggerId = useCallback((value?: string) => `${id}-toggle-item:${value}`, [id]);
  const tooltip = useTooltip({ ids: { trigger: getTriggerId } });
  return (
    <Tooltip.RootProvider value={tooltip}>
      <ToggleGroup.Root
        defaultValue={['bold']}
        ids={{ item: getTriggerId }}
      >
        {items.map((item) => (
          <ToggleGroup.Item
            key={item.value}
            value={item.value}
            aria-label={item.label}
            asChild
          >
            <Tooltip.Trigger value={item.value}>{item.icon}</Tooltip.Trigger>
          </ToggleGroup.Item>
        ))}
      </ToggleGroup.Root>
      <Portal>
        <Tooltip.Positioner>
          <Tooltip.Content>
            {items.find((item) => item.value === tooltip.triggerValue)?.label}
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.RootProvider>
  );
};
