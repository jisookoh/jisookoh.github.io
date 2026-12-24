'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ToggleGroup, useToggleGroup } from '@repo/ui/toggle-group';
import { AlignCenterIcon, AlignJustifyIcon, AlignLeftIcon, AlignRightIcon } from '@repo/ui/icons';
export const RootProvider = () => {
  const toggleGroup = useToggleGroup({ defaultValue: ['left'] });
  return (
    <>
      <output>가운데로 설정: {String(toggleGroup.value)}</output>
      <ToggleGroup.RootProvider value={toggleGroup}>
        <ToggleGroup.Item value="left" aria-label="왼쪽 정렬">
          <AlignLeftIcon />
        </ToggleGroup.Item>
        <ToggleGroup.Item value="center" aria-label="가운데 정렬">
          <AlignCenterIcon />
        </ToggleGroup.Item>
        <ToggleGroup.Item value="right" aria-label="오른쪽 정렬">
          <AlignRightIcon />
        </ToggleGroup.Item>
        <ToggleGroup.Item value="justify" aria-label="양쪽 정렬">
          <AlignJustifyIcon />
        </ToggleGroup.Item>
      </ToggleGroup.RootProvider>
    </>
  );
};
