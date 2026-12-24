'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { FloatingPanel, useFloatingPanel } from '@repo/ui/floating-panel';
import { Portal } from '@ark-ui/react/portal';
import { ArrowDownLeft, GripVertical, Maximize2, Minus, XIcon } from '@repo/ui/icons';
import { useState } from 'react';
export const ControlledSize = () => {
  const [size, setSize] = useState({ width: 400, height: 300 });
  const panel = useFloatingPanel({ size, onSizeChange: (e) => setSize(e.size) });
  return (
    <FloatingPanel.RootProvider value={panel}>
      <FloatingPanel.Trigger>패널 열기·닫기</FloatingPanel.Trigger>
      <Portal>
        <FloatingPanel.Positioner>
          <FloatingPanel.Content>
            <FloatingPanel.DragTrigger>
              <FloatingPanel.Header>
                <FloatingPanel.Title>
                  <GripVertical />
                  플로팅 패널
                </FloatingPanel.Title>
                <FloatingPanel.Control>
                  <FloatingPanel.StageTrigger stage="minimized">
                    <Minus />
                  </FloatingPanel.StageTrigger>
                  <FloatingPanel.StageTrigger stage="maximized">
                    <Maximize2 />
                  </FloatingPanel.StageTrigger>
                  <FloatingPanel.StageTrigger stage="default">
                    <ArrowDownLeft />
                  </FloatingPanel.StageTrigger>
                  <FloatingPanel.CloseTrigger>
                    <XIcon />
                  </FloatingPanel.CloseTrigger>
                </FloatingPanel.Control>
              </FloatingPanel.Header>
            </FloatingPanel.DragTrigger>
            <FloatingPanel.Body>
              <p>예제 내용</p>
            </FloatingPanel.Body>

            <FloatingPanel.ResizeTrigger axis="n" />
            <FloatingPanel.ResizeTrigger axis="e" />
            <FloatingPanel.ResizeTrigger axis="w" />
            <FloatingPanel.ResizeTrigger axis="s" />
            <FloatingPanel.ResizeTrigger axis="ne" />
            <FloatingPanel.ResizeTrigger axis="se" />
            <FloatingPanel.ResizeTrigger axis="sw" />
            <FloatingPanel.ResizeTrigger axis="nw" />
          </FloatingPanel.Content>
        </FloatingPanel.Positioner>
      </Portal>
    </FloatingPanel.RootProvider>
  );
};
