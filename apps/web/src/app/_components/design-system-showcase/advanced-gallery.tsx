'use client';

import '../../examples.css';

import { useState } from 'react';

import { Button } from '@repo/ui/button';
import { ImageCropper } from '@repo/ui/image-cropper';
import { JsonTreeView } from '@repo/ui/json-tree-view';
import { Progress } from '@repo/ui/progress';
import { QrCode } from '@repo/ui/qr-code';
import { ScrollArea } from '@repo/ui/scroll-area';
import { Splitter } from '@repo/ui/splitter';
import { Swap } from '@repo/ui/swap';
import { Timer } from '@repo/ui/timer';
import { TreeView, createTreeCollection } from '@repo/ui/tree-view';
import { Check, ChevronRight, Circle, Minus, Square } from '@repo/ui/icons';

import { showcaseStyles as styles } from './design-system-showcase.styles';
import { displayLabel, ShowcaseCard, VariantRow } from './showcase-card';
import { showInteractionResult } from './showcase-feedback';

interface FileNode {
  children?: FileNode[];
  id: string;
  label: string;
}

const fileRoot: FileNode = {
  children: [
    {
      children: [
        { id: 'button', label: 'button.tsx' },
        { id: 'dialog', label: 'dialog.tsx' },
      ],
      id: 'components',
      label: 'components',
    },
    { id: 'tokens', label: 'tokens.ts' },
  ],
  id: 'root',
  label: 'src',
};

const fileCollection = createTreeCollection<FileNode>({
  nodeToChildren: (node) => node.children ?? [],
  nodeToString: (node) => node.label,
  nodeToValue: (node) => node.id,
  rootNode: fileRoot,
});

function FileTreeNode({ indexPath, node }: { indexPath: number[]; node: FileNode }) {
  const children = fileCollection.getNodeChildren(node);
  return (
    <TreeView.NodeProvider indexPath={indexPath} node={node}>
      {children.length > 0 ? (
        <TreeView.Branch>
          <TreeView.BranchControl>
            <TreeView.NodeCheckbox>
              <TreeView.NodeCheckboxIndicator
                fallback={<Square aria-hidden />}
                indeterminate={<Minus aria-hidden />}
              >
                <Check aria-hidden />
              </TreeView.NodeCheckboxIndicator>
            </TreeView.NodeCheckbox>
            <TreeView.BranchTrigger>
              <TreeView.BranchIndicator>
                <ChevronRight aria-hidden />
              </TreeView.BranchIndicator>
            </TreeView.BranchTrigger>
            <TreeView.BranchText>{node.label}</TreeView.BranchText>
          </TreeView.BranchControl>
          <TreeView.BranchContent>
            <TreeView.BranchIndentGuide />
            {children.map((child, index) => (
              <FileTreeNode indexPath={[...indexPath, index]} key={child.id} node={child} />
            ))}
          </TreeView.BranchContent>
        </TreeView.Branch>
      ) : (
        <TreeView.Item>
          <TreeView.NodeCheckbox>
            <TreeView.NodeCheckboxIndicator fallback={<Square aria-hidden />}>
              <Check aria-hidden />
            </TreeView.NodeCheckboxIndicator>
          </TreeView.NodeCheckbox>
          <TreeView.ItemIndicator>
            <Circle aria-hidden />
          </TreeView.ItemIndicator>
          <TreeView.ItemText>{node.label}</TreeView.ItemText>
        </TreeView.Item>
      )}
    </TreeView.NodeProvider>
  );
}

function SwapDemo() {
  const [swapped, setSwapped] = useState(false);

  const handleSwap = () => {
    const nextSwapped = !swapped;
    setSwapped(nextSwapped);
    showInteractionResult('Swap', nextSwapped ? '결과 콘텐츠 표시' : '기본 콘텐츠 표시');
  };

  return (
    <Button onClick={handleSwap} visual="outline">
      <Swap.Root swap={swapped}>
        <Swap.Indicator type="off">결과 표시</Swap.Indicator>
        <Swap.Indicator type="on">결과 표시 중</Swap.Indicator>
      </Swap.Root>
    </Button>
  );
}

function ProgressDemo() {
  const [value, setValue] = useState(25);

  const advance = () => {
    const nextValue = value >= 100 ? 0 : Math.min(value + 25, 100);
    setValue(nextValue);
    showInteractionResult('Progress', `진행률 ${nextValue}%`);
  };

  return (
    <>
      <VariantRow label="linear">
        {(['neutral', 'success', 'warning', 'danger'] as const).map((variant, index) => (
          <Progress.Root
            key={variant}
            max={100}
            value={Math.min(value + index * 10, 100)}
            variant={variant}
          >
            <Progress.Label>{displayLabel(variant)}</Progress.Label>
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
            <Progress.ValueText />
          </Progress.Root>
        ))}
        <Button onClick={advance} size="sm" visual="outline">
          진행률 +25%
        </Button>
      </VariantRow>
      <VariantRow label="circular + indeterminate">
        <Progress.Root max={100} value={value} variant="success">
          <Progress.Label>원형 진행률</Progress.Label>
          <Progress.Circle>
            <Progress.CircleTrack />
            <Progress.CircleRange />
          </Progress.Circle>
          <Progress.ValueText />
        </Progress.Root>
        <Progress.Root value={null} variant="neutral">
          <Progress.Label>일부 선택</Progress.Label>
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress.Root>
      </VariantRow>
    </>
  );
}

function QrCodeDemo() {
  const [revision, setRevision] = useState(1);

  const regenerate = () => {
    const nextRevision = revision + 1;
    setRevision(nextRevision);
    showInteractionResult('QR code', `${nextRevision}번째 값으로 다시 생성`);
  };

  return (
    <>
      <VariantRow label="크기">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <QrCode.Root key={size} size={size} value={`boilerplate:${size}:${revision}`}>
            <QrCode.Frame aria-label={`${size} project QR code`} role="img">
              <QrCode.Pattern />
            </QrCode.Frame>
            <QrCode.DownloadTrigger fileName={`boilerplate-${size}`} mimeType="image/png">
              다운로드 {displayLabel(size)}
            </QrCode.DownloadTrigger>
          </QrCode.Root>
        ))}
      </VariantRow>
      <Button onClick={regenerate} size="sm" visual="outline">
        QR 값 변경
      </Button>
    </>
  );
}

export function AdvancedGallery() {
  return (
    <>
      <ShowcaseCard
        description="neutral/success/warning/danger 상태와 세 가지 크기의 진행률을 비교합니다."
        id="progress"
        interactive
        name="진행률"
      >
        <ProgressDemo />
      </ShowcaseCard>

      <ShowcaseCard
        description="시작·일시정지·재설정 동작과 screen reader용 timer 라이브 값을 제공합니다."
        id="timer"
        interactive
        name="타이머"
      >
        <VariantRow label="countdown">
          <Timer.Root
            autoStart={false}
            countdown
            onComplete={() => showInteractionResult('Timer', '카운트다운 완료')}
            startMs={30_000}
            translations={{ areaLabel: () => 'Countdown timer' }}
          >
            <Timer.Area>
              <Timer.Item type="minutes" />
              <Timer.Separator>:</Timer.Separator>
              <Timer.Item type="seconds" />
            </Timer.Area>
            <Timer.Control>
              <Timer.ActionTrigger
                action="start"
                onClick={() => showInteractionResult('Timer', '카운트다운 시작')}
              >
                시작
              </Timer.ActionTrigger>
              <Timer.ActionTrigger
                action="pause"
                onClick={() => showInteractionResult('Timer', '카운트다운 일시정지')}
              >
                일시 정지
              </Timer.ActionTrigger>
              <Timer.ActionTrigger
                action="resume"
                onClick={() => showInteractionResult('Timer', '카운트다운 재개')}
              >
                계속
              </Timer.ActionTrigger>
              <Timer.ActionTrigger
                action="reset"
                onClick={() => showInteractionResult('Timer', '30초로 재설정')}
              >
                초기화
              </Timer.ActionTrigger>
            </Timer.Control>
          </Timer.Root>
        </VariantRow>
        <VariantRow label="stopwatch">
          <Timer.Root autoStart={false} startMs={0} translations={{ areaLabel: () => 'Stopwatch' }}>
            <Timer.Area>
              <Timer.Item type="minutes" />
              <Timer.Separator>:</Timer.Separator>
              <Timer.Item type="seconds" />
              <Timer.Separator>.</Timer.Separator>
              <Timer.Item type="milliseconds" />
            </Timer.Area>
            <Timer.Control>
              <Timer.ActionTrigger action="start">시작</Timer.ActionTrigger>
              <Timer.ActionTrigger action="pause">일시 정지</Timer.ActionTrigger>
              <Timer.ActionTrigger action="resume">계속</Timer.ActionTrigger>
              <Timer.ActionTrigger action="reset">초기화</Timer.ActionTrigger>
            </Timer.Control>
          </Timer.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="트리 의미 구조, 확장·선택·체크 상태와 방향키 탐색을 제공합니다."
        id="tree-view"
        interactive
        name="트리 뷰"
      >
        <TreeView.Root
          collection={fileCollection}
          defaultCheckedValue={[]}
          defaultExpandedValue={['components']}
          onSelectionChange={(details) =>
            showInteractionResult(
              'Tree view',
              details.selectedValue.length > 0
                ? `${details.selectedValue.join(', ')} 선택`
                : '선택 해제',
            )
          }
          selectionMode="multiple"
        >
          <TreeView.Label>소스 파일</TreeView.Label>
          <TreeView.Tree>
            {fileCollection.getNodeChildren(fileRoot).map((node, index) => (
              <FileTreeNode indexPath={[index]} key={node.id} node={node} />
            ))}
          </TreeView.Tree>
        </TreeView.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="네이티브 스크롤 동작 위에 키보드 접근 가능한 커스텀 스크롤바를 구성합니다."
        id="scroll-area"
        interactive
        name="스크롤 영역"
      >
        <ScrollArea.Root className={styles.scrollArea} variant="subtle">
          <ScrollArea.Viewport tabIndex={0}>
            <ScrollArea.Content className={styles.scrollContent}>
              {Array.from({ length: 12 }, (_, index) => (
                <p key={index}>컴포넌트 행 {index + 1} — 키보드와 포인터 지원</p>
              ))}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="vertical">
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="키보드 방향키/Home/End와 포인터 드래그로 두 패널의 크기를 조절합니다."
        id="splitter"
        interactive
        name="분할 패널"
      >
        <Splitter.Root
          className={styles.splitter}
          defaultSize={[45, 55]}
          onCollapse={(details) =>
            showInteractionResult('Splitter', `${details.panelId} 패널 접힘`)
          }
          onExpand={(details) => showInteractionResult('Splitter', `${details.panelId} 패널 펼침`)}
          onResizeEnd={(details) =>
            showInteractionResult(
              'Splitter',
              `패널 비율 ${details.size.map((size) => Math.round(size)).join(' : ')}`,
            )
          }
          panels={[
            { collapsedSize: 0, collapsible: true, id: 'preview', minSize: 20 },
            { collapsedSize: 0, collapsible: true, id: 'code', minSize: 20 },
          ]}
          variant="subtle"
        >
          <Splitter.Panel id="preview">미리보기</Splitter.Panel>
          <Splitter.ResizeTrigger aria-label="미리보기와 코드 너비 조절" id="preview:code">
            <Splitter.ResizeTriggerIndicator />
          </Splitter.ResizeTrigger>
          <Splitter.Panel id="code">코드</Splitter.Panel>
        </Splitter.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="동적으로 인코딩된 SVG 패턴과 접근 가능한 이미지 이름을 제공합니다."
        id="qr-code"
        interactive
        name="QR 코드"
      >
        <QrCodeDemo />
      </ShowcaseCard>

      <ShowcaseCard
        description="선택 영역 이동·크기 조절·확대와 키보드 미세 조정을 지원합니다."
        id="image-cropper"
        interactive
        name="이미지 자르기"
      >
        <ImageCropper.Root
          className={styles.cropper}
          defaultZoom={1}
          initialCrop={{ height: 120, width: 180, x: 50, y: 40 }}
          maxZoom={4}
          minZoom={1}
        >
          <ImageCropper.Viewport>
            <ImageCropper.Image
              alt="보라색 그라데이션 자르기 예제"
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Cdefs%3E%3ClinearGradient id='g'%3E%3Cstop stop-color='%237c3aed'/%3E%3Cstop offset='1' stop-color='%232563eb'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23g)'/%3E%3Ccircle cx='400' cy='250' r='120' fill='white' fill-opacity='.65'/%3E%3C/svg%3E"
            />
            <ImageCropper.Grid axis="horizontal" />
            <ImageCropper.Grid axis="vertical" />
            <ImageCropper.Selection>
              {(['n', 'e', 's', 'w', 'ne', 'se', 'sw', 'nw'] as const).map((position) => (
                <ImageCropper.Handle key={position} position={position} />
              ))}
            </ImageCropper.Selection>
          </ImageCropper.Viewport>
          <ImageCropper.Context>
            {(api) => (
              <div className={styles.actions}>
                <Button
                  onClick={() => {
                    api.zoomBy(0.25);
                    showInteractionResult(
                      'Image cropper',
                      `확대: ${Math.min(api.zoom + 0.25, 4).toFixed(1)}x`,
                    );
                  }}
                  size="sm"
                  visual="outline"
                >
                  확대
                </Button>
                <Button
                  onClick={() => {
                    const rotation = (api.rotation + 90) % 360;
                    api.setRotation(rotation);
                    showInteractionResult('Image cropper', `회전: ${rotation}°`);
                  }}
                  size="sm"
                  visual="outline"
                >
                  90도 회전
                </Button>
                <Button
                  onClick={() => {
                    api.flipHorizontally();
                    showInteractionResult('Image cropper', '가로 뒤집기 전환');
                  }}
                  size="sm"
                  visual="outline"
                >
                  좌우 반전
                </Button>
                <Button
                  onClick={() => {
                    api.reset();
                    showInteractionResult('Image cropper', '자르기 상태 초기화');
                  }}
                  size="sm"
                  visual="outline"
                >
                  초기화
                </Button>
              </div>
            )}
          </ImageCropper.Context>
        </ImageCropper.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="객체·배열·원시값을 타입별 색상으로 표시하고 트리 키보드 탐색을 제공합니다."
        id="json-tree-view"
        interactive
        name="JSON 트리"
      >
        <JsonTreeView.Root
          data={{
            components: 53,
            generated: '2026-10-16',
            ready: true,
            variants: ['size', 'tone', 'visual'],
          }}
          defaultExpandedDepth={2}
          onExpandedChange={(details) =>
            showInteractionResult('JSON tree view', `${details.expandedValue.length}개 노드 펼침`)
          }
          variant="subtle"
        >
          <JsonTreeView.Tree
            aria-label="디자인 시스템 JSON"
            arrow={<ChevronRight aria-hidden />}
            indentGuide
          />
        </JsonTreeView.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="두 콘텐츠를 같은 공간에서 전환하며 애니메이션 상태를 유지합니다."
        id="swap"
        interactive
        name="콘텐츠 전환"
      >
        <SwapDemo />
      </ShowcaseCard>
    </>
  );
}
