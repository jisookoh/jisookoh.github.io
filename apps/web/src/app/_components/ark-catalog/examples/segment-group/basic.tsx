'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { SegmentGroup } from '@repo/ui/segment-group';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'pill',
  orientation = 'horizontal',
  disabled = false,
  readOnly = false,
}: ExampleOptions = {}) {
  const frameworks = ['React', 'Solid', 'Svelte', 'Vue'];
  return (
    <SegmentGroup.Root
      size={size}
      variant={variant === 'underline' ? 'underline' : 'pill'}
      orientation={orientation}
      disabled={disabled}
      readOnly={readOnly}
      defaultValue="React"
    >
      <SegmentGroup.Indicator />
      {frameworks.map((framework) => (
        <SegmentGroup.Item key={framework} value={framework}>
          <SegmentGroup.ItemText>{framework}</SegmentGroup.ItemText>
          <SegmentGroup.ItemControl />
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
      ))}
    </SegmentGroup.Root>
  );
}
