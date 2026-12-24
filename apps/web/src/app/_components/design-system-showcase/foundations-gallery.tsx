'use client';

import { useState } from 'react';

import { Avatar } from '@repo/ui/avatar';
import { Button } from '@repo/ui/button';
import { Callout } from '@repo/ui/callout';
import { Chips } from '@repo/ui/chips';
import { CodeEditor } from '@repo/ui/code-editor';
import { Info } from '@repo/ui/icons';
import { Marquee } from '@repo/ui/marquee';
import { Skeleton } from '@repo/ui/skeleton';
import { Table } from '@repo/ui/table';

import { showcaseStyles as styles } from './design-system-showcase.styles';
import { sizes, displayLabel, ShowcaseCard, VariantRow } from './showcase-card';
import { showInteractionResult } from './showcase-feedback';

const buttonVisuals = ['solid', 'outline', 'ghost', 'danger', 'primary', 'success'] as const;
const tones = ['success', 'warning', 'danger', 'info'] as const;

const swatches = [
  { className: styles.swatchBackground, label: 'background' },
  { className: styles.swatchSurface, label: 'surface' },
  { className: styles.swatchElevated, label: 'elevatedSurface' },
  { className: styles.swatchInteractive, label: 'interactive' },
  { className: styles.swatchSuccess, label: 'successSurface' },
  { className: styles.swatchWarning, label: 'warningSurface' },
  { className: styles.swatchDanger, label: 'dangerSurface' },
  { className: styles.swatchInfo, label: 'infoSurface' },
] as const;

const codeExample = '<Button size="md" visual="primary">\n  계속\n</Button>';

function CodeEditorDemo() {
  const copyCode = () => {
    void navigator.clipboard
      .writeText(codeExample)
      .then(() => showInteractionResult('Code editor', '컴포넌트 코드 복사 완료'))
      .catch(() => showInteractionResult('Code editor', '브라우저의 복사 권한을 확인해 주세요.'));
  };

  return (
    <CodeEditor.Root minWidth={420}>
      <CodeEditor.Header>
        <CodeEditor.Meta>
          <CodeEditor.WindowControls />
          <CodeEditor.Language>tsx</CodeEditor.Language>
        </CodeEditor.Meta>
        <CodeEditor.Actions>
          <Button onClick={copyCode} size="sm" visual="ghost">
            복사
          </Button>
        </CodeEditor.Actions>
      </CodeEditor.Header>
      <CodeEditor.View code={codeExample} label="버튼 컴포넌트 예제" />
    </CodeEditor.Root>
  );
}

function MarqueeDemo() {
  return (
    <Marquee.Root defaultPaused size="md" translations={{ root: 'Component updates' }}>
      <Marquee.Viewport>
        <Marquee.Content>
          {['Accessible', 'Composable', 'Typed', 'Responsive'].map((item) => (
            <Marquee.Item key={item}>{item}</Marquee.Item>
          ))}
        </Marquee.Content>
      </Marquee.Viewport>
      <Marquee.Context>
        {(api) => (
          <Button
            onClick={() => {
              api.togglePause();
              showInteractionResult('Marquee', api.paused ? '재생 시작' : '일시정지');
            }}
            size="sm"
            visual="outline"
          >
            {api.paused ? 'Play' : 'Pause'}
          </Button>
        )}
      </Marquee.Context>
    </Marquee.Root>
  );
}

const tableRows = [
  ['버튼', '준비 완료', '18'],
  ['대화상자', '준비 완료', '3'],
  ['선택 목록', '준비 완료', '6'],
] as const;

function TableDemo() {
  const [sortDirection, setSortDirection] = useState<'ascending' | 'descending'>('ascending');
  const rows = [...tableRows].sort(([left], [right]) =>
    sortDirection === 'ascending' ? left.localeCompare(right) : right.localeCompare(left),
  );

  const toggleSort = () => {
    const nextDirection = sortDirection === 'ascending' ? 'descending' : 'ascending';
    setSortDirection(nextDirection);
    showInteractionResult('Table', `Component 열 ${nextDirection} 정렬 완료`);
  };

  return (
    <Table.Root maxWidth="720px" tableProps={{ 'aria-label': 'Component status' }}>
      <Table.Caption>컴포넌트 준비 상태</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell onSortClick={toggleSort} sortDirection={sortDirection}>
            컴포넌트
          </Table.HeaderCell>
          <Table.HeaderCell>상태</Table.HeaderCell>
          <Table.HeaderCell align="end">변형</Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map(([component, status, variants]) => (
          <Table.Row key={component}>
            <Table.Cell>{component}</Table.Cell>
            <Table.Cell>{status}</Table.Cell>
            <Table.Cell align="end">{variants}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}

export function FoundationsGallery() {
  return (
    <>
      <ShowcaseCard
        description="배경, 표면, 상호작용 및 상태에 사용하는 의미 기반 색상입니다."
        id="color-tokens"
        name="의미별 색상"
      >
        <div className={styles.swatchGrid}>
          {swatches.map((swatch) => (
            <div className={`${styles.swatch} ${swatch.className}`} key={swatch.label}>
              <span className={styles.swatchLabel}>{swatch.label}</span>
            </div>
          ))}
        </div>
      </ShowcaseCard>

      <ShowcaseCard
        description="6가지 시각 형태와 sm/md/lg 크기, 비활성·로딩 상태를 한 번에 비교합니다."
        id="button"
        interactive
        name="버튼"
      >
        {buttonVisuals.map((visual) => (
          <VariantRow key={visual} label={visual}>
            {sizes.map((size) => (
              <Button
                key={size}
                onClick={() => showInteractionResult('Button', `${visual} / ${size} 클릭 성공`)}
                size={size}
                visual={visual}
              >
                {displayLabel(size)}
              </Button>
            ))}
          </VariantRow>
        ))}
        <VariantRow label="상태">
          <Button disabled>비활성</Button>
          <Button isLoading>불러오는 중</Button>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="성공·오류·경고·정보 색상과 세 가지 크기를 확인합니다."
        id="chips"
        name="칩"
      >
        {tones.map((tone) => (
          <VariantRow key={tone} label={tone}>
            {sizes.map((size) => (
              <Chips key={size} size={size} tone={tone === 'danger' ? 'error' : tone}>
                {displayLabel(size)}
              </Chips>
            ))}
          </VariantRow>
        ))}
      </ShowcaseCard>

      <ShowcaseCard
        description="원형·둥근 사각형·정사각형 로딩 자리 표시자와 애니메이션 상태입니다."
        id="skeleton"
        name="스켈레톤"
      >
        <VariantRow label="pulse">
          <Skeleton className={styles.skeletonCircle} shape="circle" />
          <Skeleton className={styles.skeletonRectangle} shape="rounded" />
          <Skeleton className={styles.skeletonSquare} shape="square" />
        </VariantRow>
        <VariantRow label="static">
          <Skeleton animation="none" className={styles.skeletonLine} shape="rounded" />
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="circle/rounded 형태와 sm/md/lg 크기에서 폴백 콘텐츠를 확인합니다."
        id="avatar"
        name="아바타"
      >
        {(['circle', 'rounded'] as const).map((shape) => (
          <VariantRow key={shape} label={shape}>
            {sizes.map((size) => (
              <Avatar.Root key={size} shape={shape} size={size}>
                <Avatar.Fallback>{size.toUpperCase()}</Avatar.Fallback>
              </Avatar.Root>
            ))}
          </VariantRow>
        ))}
      </ShowcaseCard>

      <ShowcaseCard
        description="상태별 색상과 outline/solid 형태를 status 의미 구조로 표시합니다."
        id="callout"
        name="안내 상자"
      >
        {tones.map((tone) => (
          <Callout.Root key={tone} tone={tone} visual={tone === 'info' ? 'outline' : 'solid'}>
            <Callout.Icon>
              <Info aria-hidden />
            </Callout.Icon>
            <Callout.Title>{displayLabel(tone)}</Callout.Title>
            <Callout.Description>
              상태 메시지와 다음 행동을 명확하게 전달합니다.
            </Callout.Description>
          </Callout.Root>
        ))}
      </ShowcaseCard>

      <ShowcaseCard
        description="언어, 메타데이터, 액션을 포함한 읽기 전용 코드 표면입니다."
        id="code-editor"
        interactive
        name="코드 뷰어"
      >
        <CodeEditorDemo />
      </ShowcaseCard>

      <ShowcaseCard
        description="움직임 감소 설정을 존중하며 반복 콘텐츠와 일시정지를 제공합니다."
        id="marquee"
        interactive
        name="흐르는 텍스트"
      >
        <MarqueeDemo />
      </ShowcaseCard>

      <ShowcaseCard
        description="캡션과 헤더를 가진 의미론적 표입니다. 좁은 화면에서는 가로 스크롤됩니다."
        id="table"
        interactive
        name="표"
      >
        <TableDemo />
      </ShowcaseCard>
    </>
  );
}
