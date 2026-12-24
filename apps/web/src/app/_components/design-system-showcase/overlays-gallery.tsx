'use client';

import '../../examples.css';

import { useEffect, useState } from 'react';

import { Button } from '@repo/ui/button';
import { Clipboard } from '@repo/ui/clipboard';
import { Dialog } from '@repo/ui/dialog';
import { Drawer } from '@repo/ui/drawer';
import { FloatingPanel } from '@repo/ui/floating-panel';
import { HoverCard } from '@repo/ui/hover-card';
import { Check, ChevronDown, CircleCheck, Copy, Info, X } from '@repo/ui/icons';
import { Menu } from '@repo/ui/menu';
import { Popover } from '@repo/ui/popover';
import { Toast, createToaster } from '@repo/ui/toast';
import { Tooltip } from '@repo/ui/tooltip';
import { Tour, useTour } from '@repo/ui/tour';

import { showcaseStyles as styles } from './design-system-showcase.styles';
import { displayLabel, ShowcaseCard, VariantRow } from './showcase-card';
import { showInteractionResult } from './showcase-feedback';

function TourDemo() {
  const tour = useTour({
    steps: [
      {
        actions: [{ action: 'next', label: '다음' }],
        description: '공개 컴포넌트를 분류별로 확인할 수 있습니다.',
        id: 'welcome',
        title: '사전에 오신 것을 환영합니다.',
        type: 'dialog',
      },
      {
        actions: [{ action: 'dismiss', label: '완료' }],
        description: 'Tab과 방향키로 조작해 보세요.',
        id: 'finish',
        title: '키보드로 사용해 보기',
        type: 'dialog',
      },
    ],
  });

  return (
    <>
      <Button
        onClick={() => {
          tour.start();
          showInteractionResult('Tour', '안내 투어 시작');
        }}
        visual="outline"
      >
        안내 시작
      </Button>
      <Tour.Root tour={tour} variant="subtle">
        <Tour.Portal>
          <Tour.Backdrop />
          <Tour.Positioner>
            <Tour.Content>
              <Tour.Title />
              <Tour.Description />
              <Tour.ProgressText />
              <Tour.Control>
                <Tour.Actions>
                  {(actions) =>
                    actions.map((action) => (
                      <Tour.ActionTrigger action={action} key={action.label}>
                        {action.label}
                      </Tour.ActionTrigger>
                    ))
                  }
                </Tour.Actions>
              </Tour.Control>
              <Tour.CloseTrigger aria-label="안내 닫기">
                <X aria-hidden />
              </Tour.CloseTrigger>
            </Tour.Content>
          </Tour.Positioner>
        </Tour.Portal>
      </Tour.Root>
    </>
  );
}

function ToastDemo() {
  const [toaster] = useState(() =>
    createToaster({ duration: 5_000, overlap: true, placement: 'bottom-end' }),
  );

  useEffect(
    () => () => {
      toaster.remove();
    },
    [toaster],
  );

  return (
    <>
      <div className={styles.actions}>
        {(['success', 'info', 'warning', 'error'] as const).map((type) => (
          <Button
            key={type}
            onClick={() =>
              toaster.create({
                action:
                  type === 'success'
                    ? {
                        label: '실행 취소',
                        onClick: () => showInteractionResult('Toast action', 'Undo 실행'),
                      }
                    : undefined,
                closable: true,
                description: `The ${type} notification is announced in a live region.`,
                title: `${type[0]?.toUpperCase()}${type.slice(1)} toast`,
                type,
              })
            }
            size="sm"
            visual="outline"
          >
            {type}
          </Button>
        ))}
      </div>
      <Toast.Portal>
        <Toast.Toaster toaster={toaster} variant="subtle">
          {(item) => (
            <Toast.Root>
              <Toast.StatusIcon aria-hidden="true">
                <CircleCheck aria-hidden />
              </Toast.StatusIcon>
              <Toast.Title>{item.title}</Toast.Title>
              <Toast.Description>{item.description}</Toast.Description>
              {item.action ? <Toast.ActionTrigger>{item.action.label}</Toast.ActionTrigger> : null}
              <Toast.CloseTrigger aria-label="알림 닫기">
                <X aria-hidden />
              </Toast.CloseTrigger>
            </Toast.Root>
          )}
        </Toast.Toaster>
      </Toast.Portal>
    </>
  );
}

function MenuDemo() {
  const [notifications, setNotifications] = useState(true);
  const [density, setDensity] = useState('comfortable');

  return (
    <>
      <VariantRow label="options">
        <Menu.Root
          closeOnSelect={false}
          onSelect={(details) => showInteractionResult('Menu', `${details.value} 항목 선택`)}
        >
          <Menu.Trigger>작업 열기</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.ItemGroup id="actions">
                  <Menu.ItemGroupLabel>작업</Menu.ItemGroupLabel>
                  <Menu.Item value="edit">
                    <Menu.ItemText>편집</Menu.ItemText>
                  </Menu.Item>
                  <Menu.Item value="duplicate">
                    <Menu.ItemText>복제</Menu.ItemText>
                  </Menu.Item>
                </Menu.ItemGroup>
                <Menu.Separator />
                <Menu.CheckboxItem
                  checked={notifications}
                  onCheckedChange={(checked) => {
                    setNotifications(checked);
                    showInteractionResult('Menu checkbox', `알림 ${checked ? '켜짐' : '꺼짐'}`);
                  }}
                  value="notifications"
                >
                  알림
                  <Menu.ItemIndicator>
                    <Check aria-hidden />
                  </Menu.ItemIndicator>
                </Menu.CheckboxItem>
                <Menu.RadioItemGroup
                  id="density"
                  onValueChange={(details) => {
                    setDensity(details.value);
                    showInteractionResult('Menu radio', `밀도: ${details.value}`);
                  }}
                  value={density}
                >
                  <Menu.ItemGroupLabel>밀도</Menu.ItemGroupLabel>
                  {['compact', 'comfortable'].map((value) => (
                    <Menu.RadioItem key={value} value={value}>
                      {value}
                      <Menu.ItemIndicator>
                        <Check aria-hidden />
                      </Menu.ItemIndicator>
                    </Menu.RadioItem>
                  ))}
                </Menu.RadioItemGroup>
                <Menu.Item disabled value="delete">
                  <Menu.ItemText>삭제</Menu.ItemText>
                </Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </VariantRow>
      <VariantRow label="context menu">
        <Menu.Root
          onSelect={(details) => showInteractionResult('Context menu', `${details.value} 실행`)}
        >
          <Menu.ContextTrigger>이 영역을 우클릭하세요.</Menu.ContextTrigger>
          <Menu.Portal>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.Item value="inspect">항목 검사</Menu.Item>
                <Menu.Item value="copy-path">경로 복사</Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </VariantRow>
    </>
  );
}

export function OverlaysGallery() {
  return (
    <>
      <ShowcaseCard
        description="readonly 값, 복사 버튼과 성공 상태를 하나의 접근 가능한 컨트롤로 제공합니다."
        id="clipboard"
        interactive
        name="클립보드"
      >
        <Clipboard.Root
          defaultValue="npm create project@latest"
          onStatusChange={(details) => {
            if (details.copied) {
              showInteractionResult('Clipboard', '설치 명령어 복사 완료');
            }
          }}
          variant="subtle"
        >
          <Clipboard.Label>설치 명령어</Clipboard.Label>
          <Clipboard.Control>
            <Clipboard.Input />
            <Clipboard.Trigger>
              <Copy aria-hidden />
              복사
            </Clipboard.Trigger>
          </Clipboard.Control>
          <Clipboard.Indicator copied="Copied">
            <Check aria-hidden /> 복사 준비 완료
          </Clipboard.Indicator>
        </Clipboard.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="포커스 트랩, Escape 닫기와 트리거 포커스 복원을 검증합니다."
        id="dialog"
        interactive
        name="대화상자"
      >
        <VariantRow label="크기">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Dialog.Root
              key={size}
              onOpenChange={(details) =>
                showInteractionResult(
                  'Dialog',
                  `${size.toUpperCase()} 다이얼로그 ${details.open ? '열림' : '닫힘'}`,
                )
              }
              size={size}
            >
              <Dialog.Trigger>열기 {displayLabel(size)}</Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                  <Dialog.Content>
                    <Dialog.Title>{size.toUpperCase()} 대화상자</Dialog.Title>
                    <Dialog.Description>
                      창을 닫을 때까지 초점이 내부에서 이동합니다.
                    </Dialog.Description>
                    <Dialog.CloseTrigger aria-label={`Close ${size} dialog`}>
                      <X aria-hidden />
                    </Dialog.CloseTrigger>
                  </Dialog.Content>
                </Dialog.Positioner>
              </Dialog.Portal>
            </Dialog.Root>
          ))}
        </VariantRow>
        <VariantRow label="non-modal">
          <Dialog.Root
            modal={false}
            onOpenChange={(details) =>
              showInteractionResult(
                'Dialog',
                `Non-modal 다이얼로그 ${details.open ? '열림' : '닫힘'}`,
              )
            }
            size="sm"
          >
            <Dialog.Trigger>비모달 열기</Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Positioner>
                <Dialog.Content>
                  <Dialog.Title>비모달 대화상자</Dialog.Title>
                  <Dialog.Description>
                    창을 연 상태에서도 페이지를 조작할 수 있습니다.
                  </Dialog.Description>
                  <Dialog.CloseTrigger aria-label="비모달 대화상자 닫기">
                    <X aria-hidden />
                  </Dialog.CloseTrigger>
                </Dialog.Content>
              </Dialog.Positioner>
            </Dialog.Portal>
          </Dialog.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="화면 가장자리에서 나타나는 모달 패널과 드래그 핸들을 제공합니다."
        id="drawer"
        interactive
        name="드로어"
      >
        <Drawer.Root
          onOpenChange={(details) =>
            showInteractionResult('Drawer', details.open ? '드로어 열림' : '드로어 닫힘')
          }
          snapPoints={[0.5, 1]}
          variant="subtle"
        >
          <Drawer.Trigger>드로어 열기</Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Backdrop />
            <Drawer.Positioner>
              <Drawer.Content>
                <Drawer.Grabber>
                  <Drawer.GrabberIndicator />
                </Drawer.Grabber>
                <Drawer.Title>컴포넌트 설정</Drawer.Title>
                <Drawer.Description>반응형 드로어 동작을 확인하세요.</Drawer.Description>
                <Drawer.CloseTrigger aria-label="드로어 닫기">
                  <X aria-hidden />
                </Drawer.CloseTrigger>
              </Drawer.Content>
            </Drawer.Positioner>
          </Drawer.Portal>
        </Drawer.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="트리거에 연결된 비모달 상세 레이어로 외부 클릭과 Escape 닫기를 지원합니다."
        id="popover"
        interactive
        name="팝오버"
      >
        <Popover.Root
          onOpenChange={(details) =>
            showInteractionResult('Popover', details.open ? '상세 레이어 열림' : '상세 레이어 닫힘')
          }
          positioning={{ placement: 'bottom-start' }}
        >
          <Popover.Trigger>
            상세 보기
            <Popover.Indicator>
              <ChevronDown aria-hidden />
            </Popover.Indicator>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Content>
                <Popover.Arrow>
                  <Popover.ArrowTip />
                </Popover.Arrow>
                <Popover.Title>컨텍스트 프로바이더</Popover.Title>
                <Popover.Description>
                  모든 부분에서 같은 스타일 레시피를 공유합니다.
                </Popover.Description>
                <Popover.CloseTrigger aria-label="팝오버 닫기">
                  <X aria-hidden />
                </Popover.CloseTrigger>
              </Popover.Content>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="hover뿐 아니라 키보드 포커스로도 열리는 보조 정보 카드입니다."
        id="hover-card"
        interactive
        name="호버 카드"
      >
        <HoverCard.Root closeDelay={0} openDelay={0} positioning={{ placement: 'bottom-start' }}>
          <HoverCard.Trigger>초점을 맞추거나 마우스를 올리세요.</HoverCard.Trigger>
          <HoverCard.Portal>
            <HoverCard.Positioner>
              <HoverCard.Content>
                <HoverCard.Arrow>
                  <HoverCard.ArrowTip />
                </HoverCard.Arrow>
                공유 스타일로 각 부분의 모양을 통일합니다.
              </HoverCard.Content>
            </HoverCard.Positioner>
          </HoverCard.Portal>
        </HoverCard.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="focus/hover에서 표시되며 aria-describedby와 Escape 동작을 제공합니다."
        id="tooltip"
        interactive
        name="툴팁"
      >
        <VariantRow label="style">
          {(['solid', 'subtle'] as const).map((variant) => (
            <Tooltip.Root closeDelay={0} key={variant} openDelay={0} variant={variant}>
              <Tooltip.Trigger>
                <Info aria-hidden /> {displayLabel(variant)}
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Positioner>
                  <Tooltip.Content>{displayLabel(variant)} 툴팁</Tooltip.Content>
                </Tooltip.Positioner>
              </Tooltip.Portal>
            </Tooltip.Root>
          ))}
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="방향키, typeahead, 비활성 항목과 선택 후 포커스 복원을 지원합니다."
        id="menu"
        interactive
        name="메뉴"
      >
        <MenuDemo />
      </ShowcaseCard>

      <ShowcaseCard
        description="이동·크기 조절·최소화가 가능한 독립 패널이며 Escape로 닫힙니다."
        id="floating-panel"
        interactive
        name="플로팅 패널"
      >
        <FloatingPanel.Root
          closeOnEscape
          defaultPosition={{ x: 24, y: 24 }}
          defaultSize={{ height: 240, width: 340 }}
          onOpenChange={(details) =>
            showInteractionResult(
              'Floating panel',
              details.open ? '인스펙터 열림' : '인스펙터 닫힘',
            )
          }
        >
          <FloatingPanel.Trigger>검사 창 열기</FloatingPanel.Trigger>
          <FloatingPanel.Portal>
            <FloatingPanel.Positioner>
              <FloatingPanel.Content>
                <FloatingPanel.Header>
                  <FloatingPanel.DragTrigger>
                    <FloatingPanel.Title>검사 창</FloatingPanel.Title>
                  </FloatingPanel.DragTrigger>
                  <FloatingPanel.Control>
                    <FloatingPanel.StageTrigger stage="minimized">
                      최소화
                    </FloatingPanel.StageTrigger>
                    <FloatingPanel.StageTrigger stage="maximized">
                      최대화
                    </FloatingPanel.StageTrigger>
                    <FloatingPanel.StageTrigger stage="default">복원</FloatingPanel.StageTrigger>
                    <FloatingPanel.CloseTrigger aria-label="검사 창 닫기">
                      <X aria-hidden />
                    </FloatingPanel.CloseTrigger>
                  </FloatingPanel.Control>
                </FloatingPanel.Header>
                <FloatingPanel.Body>창을 끌거나 크기를 조정하세요.</FloatingPanel.Body>
                <FloatingPanel.ResizeTrigger axis="se" />
              </FloatingPanel.Content>
            </FloatingPanel.Positioner>
          </FloatingPanel.Portal>
        </FloatingPanel.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="단계형 안내 레이어의 시작·다음·완료·Escape 흐름을 확인합니다."
        id="tour"
        interactive
        name="둘러보기"
      >
        <TourDemo />
      </ShowcaseCard>

      <ShowcaseCard
        description="라이브 리전, 상태 색상, 자동 닫기와 명시적 닫기를 제공합니다."
        id="toast"
        interactive
        name="토스트"
      >
        <ToastDemo />
      </ShowcaseCard>
    </>
  );
}
