'use client';

import '../../examples.css';

import { Accordion } from '@repo/ui/accordion';
import { Carousel } from '@repo/ui/carousel';
import { Collapsible } from '@repo/ui/collapsible';
import { ChevronDown, ChevronLeft, ChevronRight, Circle, Pause, Play } from '@repo/ui/icons';
import { NavigationMenu } from '@repo/ui/navigation-menu';
import { Pagination } from '@repo/ui/pagination';
import { Steps } from '@repo/ui/steps';
import { Tabs } from '@repo/ui/tabs';

import { ShowcaseCard, VariantRow } from './showcase-card';
import { showInteractionResult } from './showcase-feedback';

export function NavigationGallery() {
  return (
    <>
      <ShowcaseCard
        description="outline/plain 형태, 다중 패널과 방향키 이동을 확인합니다."
        id="accordion"
        interactive
        name="아코디언"
      >
        {(['outline', 'plain'] as const).map((variant) => (
          <Accordion.Root
            collapsible
            defaultValue={variant === 'outline' ? ['api'] : []}
            key={variant}
            multiple={variant === 'outline'}
            onValueChange={(details) =>
              showInteractionResult(
                'Accordion',
                details.value.length > 0
                  ? `${details.value.join(', ')} 패널 열림`
                  : '모든 패널 닫힘',
              )
            }
            variant={variant}
          >
            {['api', 'accessibility'].map((value) => (
              <Accordion.Item key={value} value={value}>
                <Accordion.ItemTrigger>
                  {value}
                  <Accordion.ItemIndicator>
                    <ChevronDown aria-hidden />
                  </Accordion.ItemIndicator>
                </Accordion.ItemTrigger>
                <Accordion.ItemContent>
                  {value === 'api'
                    ? 'Compound parts share a typed style context.'
                    : 'Keyboard and screen-reader behavior comes from Ark UI.'}
                </Accordion.ItemContent>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        ))}
      </ShowcaseCard>

      <ShowcaseCard
        description="콘텐츠 영역을 열고 닫으며 aria-expanded 상태를 자동 관리합니다."
        id="collapsible"
        interactive
        name="접기·펼치기"
      >
        <VariantRow label="interactive">
          <Collapsible.Root
            onOpenChange={(details) =>
              showInteractionResult('Collapsible', details.open ? '콘텐츠 열림' : '콘텐츠 닫힘')
            }
            variant="outline"
          >
            <Collapsible.Trigger>
              구현 참고 사항
              <Collapsible.Indicator>
                <ChevronDown aria-hidden />
              </Collapsible.Indicator>
            </Collapsible.Trigger>
            <Collapsible.Content>빌드할 때 스타일이 생성됩니다.</Collapsible.Content>
          </Collapsible.Root>
        </VariantRow>
        <VariantRow label="disabled">
          <Collapsible.Root disabled variant="plain">
            <Collapsible.Trigger>사용할 수 없는 항목</Collapsible.Trigger>
            <Collapsible.Content>열 수 없는 내용입니다.</Collapsible.Content>
          </Collapsible.Root>
        </VariantRow>
      </ShowcaseCard>

      <ShowcaseCard
        description="line/enclosed 형태와 수동 키보드 활성화 패턴을 나란히 비교합니다."
        id="tabs"
        interactive
        name="탭"
      >
        {(
          [
            { activationMode: 'manual', orientation: 'horizontal', variant: 'line' },
            { activationMode: 'automatic', orientation: 'vertical', variant: 'enclosed' },
          ] as const
        ).map(({ activationMode, orientation, variant }) => (
          <Tabs.Root
            activationMode={activationMode}
            defaultValue="preview"
            key={variant}
            onValueChange={(details) => showInteractionResult('Tabs', `${details.value} 탭 선택`)}
            orientation={orientation}
            variant={variant}
          >
            <Tabs.List aria-label={`${variant} ${activationMode} example`}>
              <Tabs.Trigger value="preview">미리보기</Tabs.Trigger>
              <Tabs.Trigger value="code">코드</Tabs.Trigger>
              <Tabs.Trigger disabled value="a11y">
                접근성 (비활성)
              </Tabs.Trigger>
              <Tabs.Indicator />
            </Tabs.List>
            <Tabs.Content value="preview">컴포넌트 미리보기</Tabs.Content>
            <Tabs.Content value="code">조합 가능한 TypeScript API</Tabs.Content>
            <Tabs.Content value="a11y">키보드와 화면 읽기 지원</Tabs.Content>
          </Tabs.Root>
        ))}
      </ShowcaseCard>

      <ShowcaseCard
        description="line/enclosed 단계 표시와 이전·다음 이동 상태를 확인합니다."
        id="steps"
        interactive
        name="단계"
      >
        <Steps.Root
          count={3}
          defaultStep={0}
          isStepSkippable={(index) => index === 1}
          isStepValid={(index) => index !== 1}
          linear
          onStepChange={(details) =>
            showInteractionResult('Steps', `${details.step + 1}단계로 이동`)
          }
          onStepComplete={() => showInteractionResult('Steps', '모든 단계 완료')}
          onStepInvalid={(details) =>
            showInteractionResult('Steps', `${details.step + 1}단계 검증 필요`)
          }
          variant="enclosed"
        >
          <Steps.List aria-label="프로젝트 설정">
            {['Create', 'Configure', 'Launch'].map((label, index) => (
              <Steps.Item index={index} key={label}>
                <Steps.Trigger>
                  <Steps.Indicator>{index + 1}</Steps.Indicator>
                  {label}
                </Steps.Trigger>
                {index < 2 ? <Steps.Separator /> : null}
              </Steps.Item>
            ))}
          </Steps.List>
          <Steps.Content index={0}>프로젝트 구조를 만드세요.</Steps.Content>
          <Steps.Content index={1}>토큰과 프로바이더를 설정하세요.</Steps.Content>
          <Steps.Content index={2}>검사 후 실행하세요.</Steps.Content>
          <Steps.PrevTrigger aria-label="이전 단계">
            <ChevronLeft aria-hidden />
          </Steps.PrevTrigger>
          <Steps.NextTrigger aria-label="다음 단계">
            <ChevronRight aria-hidden />
          </Steps.NextTrigger>
        </Steps.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="outline/plain 형태에서 현재 페이지, 이전·다음 비활성 상태를 확인합니다."
        id="pagination"
        interactive
        name="페이지네이션"
      >
        {(['outline', 'plain'] as const).map((variant) => (
          <VariantRow key={variant} label={variant}>
            <Pagination.Root
              aria-label={`${variant} pagination`}
              count={50}
              defaultPage={2}
              defaultPageSize={10}
              onPageChange={(details) =>
                showInteractionResult('Pagination', `${details.page}페이지 선택`)
              }
              variant={variant}
            >
              <Pagination.PrevTrigger aria-label="이전 페이지">
                <ChevronLeft aria-hidden />
              </Pagination.PrevTrigger>
              {[1, 2, 3, 4, 5].map((page) => (
                <Pagination.Item key={page} type="page" value={page}>
                  {page}
                </Pagination.Item>
              ))}
              <Pagination.NextTrigger aria-label="다음 페이지">
                <ChevronRight aria-hidden />
              </Pagination.NextTrigger>
            </Pagination.Root>
          </VariantRow>
        ))}
      </ShowcaseCard>

      <ShowcaseCard
        description="메뉴 트리거, 링크, 인디케이터와 키보드 방향 이동을 제공합니다."
        id="navigation-menu"
        interactive
        name="탐색 메뉴"
      >
        <NavigationMenu.Root
          closeDelay={0}
          onValueChange={(details) =>
            showInteractionResult(
              'Navigation menu',
              details.value ? `${details.value} 메뉴 열림` : '메뉴 닫힘',
            )
          }
          openDelay={0}
          translations={{ rootLabel: 'Design system navigation' }}
        >
          <NavigationMenu.List>
            <NavigationMenu.Item value="components">
              <NavigationMenu.Trigger>
                컴포넌트
                <NavigationMenu.ItemIndicator>
                  <ChevronDown aria-hidden />
                </NavigationMenu.ItemIndicator>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content>
                <NavigationMenu.Link href="#forms">입력 양식</NavigationMenu.Link>
                <NavigationMenu.Link href="#overlays">오버레이</NavigationMenu.Link>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
            <NavigationMenu.Item value="tokens">
              <NavigationMenu.Link href="#color-tokens">토큰</NavigationMenu.Link>
            </NavigationMenu.Item>
            <NavigationMenu.Indicator />
          </NavigationMenu.List>
          <NavigationMenu.ViewportPositioner>
            <NavigationMenu.Viewport>
              <NavigationMenu.Arrow />
            </NavigationMenu.Viewport>
          </NavigationMenu.ViewportPositioner>
        </NavigationMenu.Root>
      </ShowcaseCard>

      <ShowcaseCard
        description="이전·다음, 인디케이터, 자동 재생 제어와 진행 텍스트를 제공합니다."
        id="carousel"
        interactive
        name="캐러셀"
      >
        <Carousel.Root
          allowMouseDrag
          aria-label="컴포넌트 주요 기능"
          loop
          onAutoplayStatusChange={(details) =>
            showInteractionResult(
              'Carousel',
              details.isPlaying ? '자동 재생 시작' : '자동 재생 일시정지',
            )
          }
          onPageChange={(details) =>
            showInteractionResult('Carousel', `${details.page + 1}번째 슬라이드 표시`)
          }
          slideCount={3}
          variant="subtle"
        >
          <Carousel.ItemGroup>
            {['Typed contexts', 'Accessible primitives', 'Responsive recipes'].map(
              (label, index) => (
                <Carousel.Item index={index} key={label}>
                  {label}
                </Carousel.Item>
              ),
            )}
          </Carousel.ItemGroup>
          <Carousel.Control>
            <Carousel.PrevTrigger aria-label="이전 슬라이드">
              <ChevronLeft aria-hidden />
            </Carousel.PrevTrigger>
            <Carousel.IndicatorGroup>
              {[0, 1, 2].map((index) => (
                <Carousel.Indicator index={index} key={index}>
                  <Circle aria-hidden />
                </Carousel.Indicator>
              ))}
            </Carousel.IndicatorGroup>
            <Carousel.NextTrigger aria-label="다음 슬라이드">
              <ChevronRight aria-hidden />
            </Carousel.NextTrigger>
            <Carousel.AutoplayTrigger aria-label="자동 재생 전환">
              <Carousel.AutoplayIndicator fallback={<Play aria-hidden />}>
                <Pause aria-hidden />
              </Carousel.AutoplayIndicator>
            </Carousel.AutoplayTrigger>
            <Carousel.ProgressText>
              <Carousel.Context>{(api) => `${api.page + 1} / 3`}</Carousel.Context>
            </Carousel.ProgressText>
          </Carousel.Control>
        </Carousel.Root>
      </ShowcaseCard>
    </>
  );
}
