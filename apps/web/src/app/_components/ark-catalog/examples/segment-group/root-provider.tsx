'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { SegmentGroup, useSegmentGroup } from '@repo/ui/segment-group';
export const RootProvider = () => {
  const frameworks = ['React', 'Solid', 'Svelte', 'Vue'];
  const segmentGroup = useSegmentGroup({ defaultValue: 'React' });
  return (
    <div className="stack">
      <SegmentGroup.RootProvider value={segmentGroup}>
        <SegmentGroup.Indicator />
        {frameworks.map((framework) => (
          <SegmentGroup.Item key={framework} value={framework}>
            <SegmentGroup.ItemText>{framework}</SegmentGroup.ItemText>
            <SegmentGroup.ItemControl />
            <SegmentGroup.ItemHiddenInput />
          </SegmentGroup.Item>
        ))}
      </SegmentGroup.RootProvider>
      <output>선택 항목: {segmentGroup.value}</output>
    </div>
  );
};
