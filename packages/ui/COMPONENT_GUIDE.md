# UI 컴포넌트 가이드

`@repo/ui`는 Ark UI가 소유하는 동작과 접근성 위에 Panda CSS 디자인을 적용한다.
공개 API는 compound component와 flat named export를 함께 제공하며 default export는
사용하지 않는다.

## 새 컴포넌트 추가 규칙

기본 폴더는 다음 형태다.

```text
src/components/<component>/
├── base-<component>.tsx
├── <component>.tsx
├── <component>.recipe.ts
├── <component>.context.ts
├── <component>.types.ts
├── <component>.test.tsx
└── index.ts
```

파일의 책임이 없으면 만들지 않는다. 특히 단일 요소 recipe에는 style context가 필요하지
않다. 컴포넌트를 추가할 때는 다음 순서를 따른다.

1. 설치된 `@ark-ui/react/<component>`의 `index.d.ts`, primitive props, ref element,
   anatomy와 실제 data attribute를 확인한다.
2. `base-*`에서 Ark primitive와 상태 hook을 최소한으로 연결한다.
3. canonical recipe를 `@repo/panda-preset`에 추가하고 Panda codegen을 실행한다.
4. 로컬 `*.recipe.ts`에서 생성된 recipe 함수와 variant 타입만 연결한다.
5. styled compound API, 명시적인 폴더/root barrel, `package.json#exports`를 갱신한다.
6. keyboard, ARIA, disabled, controlled/uncontrolled, ref와 variant를 검증한다.

Ark 상태를 별도 `useState`, reducer 또는 프로젝트 context로 복제하지 않는다. Ark
primitive에 없는 공개 상태나 prop을 임의로 만들지 않는다.

## Base와 styled 계층

`base-*` 계층은 내부 구현이다. 이 계층은 Ark primitive, `RootProvider`, render
context와 상태 hook을 보존하며 스타일, 기본 아이콘, 이벤트 재해석을 추가하지 않는다.
Ark primitive가 충분하면 함수 wrapper 대신 alias를 사용한다.

`<component>.tsx` 계층은 공개 구현이다. 이 계층은 다음만 담당한다.

- recipe variant의 기본 디자인 적용
- slot recipe class를 하위 part에 제공
- recipe class와 소비자 `className` 병합
- 유효한 DOM part의 ref 전달과 `displayName`
- compound namespace 조립

소비자 `className`은 recipe class 뒤에 병합된다. 기본 recipe class는 항상 유지되지만,
동일 specificity 규칙의 최종 결과는 CSS layer와 생성 순서의 영향을 받으므로 구조적
스타일을 무리하게 재정의하지 않는다.

## Recipe 선택 기준

- 하나의 DOM 요소이며 프로젝트 공용 contract이면 preset의 config recipe를 사용한다.
- 여러 anatomy part가 함께 variant를 공유하면 preset의 config slot recipe를 사용한다.
- 한 컴포넌트에만 필요한 작은 정적 스타일이면 UI 내부 `cva`/`sva`를 고려한다.
- 공용으로 승격된 recipe 원본을 UI 폴더에 중복 정의하지 않는다.

UI의 `*.recipe.ts`는 `@repo/styled-system/recipes` binding만 소유한다. 동적 variant는
루트 `panda.config.ts#staticCss`에 실제 값의 조합을 명시한다.

상태 스타일은 Ark가 실제로 출력하는 attribute를 기준으로 작성한다. 현재 대표
컴포넌트는 Accordion/Dialog에 `data-state`, Tabs 선택 상태에 `data-selected`를
사용한다. 공통 selector는 다음 접근성 상태를 함께 처리한다.

- disabled: native `disabled`, `data-disabled`, `aria-disabled="true"`
- invalid: `data-invalid`, `aria-invalid="true"`와 색상 외 outline
- read-only: native `readonly`, `data-readonly`, `aria-readonly="true"`와 dashed border

애니메이션에는 duration/easing token을 사용하고 `prefers-reduced-motion`에서 즉시
완료되도록 한다.

## Compound export 규칙

각 컴포넌트는 namespace object와 flat named export를 모두 제공한다.

```ts
import { Accordion, AccordionItem, AccordionRoot } from '@repo/ui';
```

`Accordion.Root`와 `AccordionRoot`는 같은 public component다. Ark anatomy의 주요
part, `RootProvider`, render `Context`, 상태 hook과 관련 타입을 누락하지 않는다.
Dialog의 `Portal`은 Dialog anatomy가 아니라 Ark의 공용 Portal primitive지만, 완전한
modal 조합을 `@repo/ui` 하나에서 만들 수 있도록 `Dialog.Portal`로 함께 제공한다.

모든 폴더 `index.ts`, `src/components/index.ts`, `src/index.ts`와 package export map은
구체적인 symbol을 명시한다.

Indicator는 `::before`/`::after`로 아이콘을 그리지 않는다. 방향, 선택, 확인처럼
아이콘이 필요한 indicator는 사용하는 쪽에서 `@repo/ui`가 export하는 Lucide icon을
children으로 명시한다. layout bar나 위치 표시처럼 아이콘이 아닌 indicator는 비워
둘 수 있다.

## Context 사용 기준

`createStrictContext<T>`는 `undefined` 기본값, generic Provider와 필수 hook만 만든다.
Provider 밖에서 hook을 호출하면 context 이름이 포함된 오류를 던진다.

컴포넌트별 context는 Root에서 계산한 slot class를 하위 part와 공유하는 경우에만
추가한다. open/value/focus/disabled 같은 동작 상태에는 Ark의 `Context`,
`use<Component>Context`, `use<Component>`와 `RootProvider`를 사용한다.

## Ref와 props 타입 규칙

- DOM을 렌더링하는 part는 Ark의 실제 element 타입으로 `forwardRef`한다.
- Root처럼 DOM이 없는 Dialog part에는 ref를 만들지 않는다.
- 한 개의 외부 ref는 Ark primitive에 직접 전달한다.
- 내부 ref와 외부 ref를 실제로 합쳐야 할 때만 React 19 cleanup을 보존하는
  `composeRefs`를 사용한다.
- props는 Ark primitive props에서 파생한다.
- recipe variant 이름은 `Omit` 후 생성된 variant 타입으로 다시 추가해 충돌을
  명시적으로 제어한다.
- `className`은 공통 `StyledPrimitiveProps`에서 관리한다.
- 불명확한 외부 값은 `unknown`에서 좁히며 `any`는 사용하지 않는다.

## 접근성 검증 항목

새 컴포넌트 테스트와 수동 검증에서 다음을 확인한다.

- semantic element, role, accessible name
- trigger와 content의 `aria-controls`, `aria-labelledby`, `aria-describedby`
- keyboard 이동, 활성화, Escape 동작과 focus 복귀
- disabled item이 focus/activation 대상에서 제외되는지
- controlled와 uncontrolled 상태 소유권
- Portal 안에서 context와 focus management가 유지되는지
- ref가 실제 DOM element를 가리키는지
- focus-visible 표시, 최소 44px touch target
- invalid/read-only 상태가 색상 외 형태로도 구분되는지
- reduced motion에서 transition/animation이 즉시 완료되는지

## 사용 예시

### Accordion

```tsx
import { Accordion, ChevronDown } from '@repo/ui';

export function HelpAccordion() {
  return (
    <Accordion.Root defaultValue={['security']} variant="outline">
      <Accordion.Item value="security">
        <Accordion.ItemTrigger>
          보안 설정
          <Accordion.ItemIndicator>
            <ChevronDown aria-hidden />
          </Accordion.ItemIndicator>
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>비밀번호와 2단계 인증을 관리합니다.</Accordion.ItemContent>
      </Accordion.Item>
    </Accordion.Root>
  );
}
```

### Dialog

```tsx
import { Dialog, X } from '@repo/ui';

export function DeleteDialog() {
  return (
    <Dialog.Root size="sm">
      <Dialog.Trigger>삭제</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>항목 삭제</Dialog.Title>
            <Dialog.Description>이 작업은 되돌릴 수 없습니다.</Dialog.Description>
            <Dialog.CloseTrigger aria-label="대화상자 닫기">
              <X aria-hidden />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

### Tabs

```tsx
import { Tabs } from '@repo/ui';

export function AccountTabs() {
  return (
    <Tabs.Root defaultValue="profile" variant="enclosed">
      <Tabs.List aria-label="계정 설정">
        <Tabs.Trigger value="profile">프로필</Tabs.Trigger>
        <Tabs.Trigger value="security">보안</Tabs.Trigger>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Content value="profile">프로필 설정</Tabs.Content>
      <Tabs.Content value="security">보안 설정</Tabs.Content>
    </Tabs.Root>
  );
}
```

검증 명령은 루트에서 `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` 순서로
실행한다.
