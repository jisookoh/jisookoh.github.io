import exampleParts from './example-parts.json';

export interface KeyboardShortcut {
  keys: string;
  action: string;
}

export interface A11yInfo {
  role: string;
  aria: readonly string[];
  note: string;
}

export interface ComparisonItem {
  compareId: string;
  whenToUse: string;
  otherWhenToUse: string;
}

const KEYBOARD_BY_ID: Record<string, readonly KeyboardShortcut[]> = {
  button: [
    { keys: 'Enter / Space', action: '버튼 동작 실행' },
    { keys: 'Tab', action: '다음 포커스 요소로 이동' },
  ],
  checkbox: [
    { keys: 'Space', action: '체크 상태 전환' },
    { keys: 'Tab', action: '다음 입력 요소로 이동' },
  ],
  switch: [
    { keys: 'Space', action: '켜기/끄기 상태 전환' },
    { keys: 'Tab', action: '다음 입력 요소로 이동' },
  ],
  'radio-group': [
    { keys: 'Arrow ↑↓ / ←→', action: '이전/다음 항목 선택 및 이동' },
    { keys: 'Space', action: '현재 포커스 항목 선택' },
  ],
  accordion: [
    { keys: 'Enter / Space', action: '현재 항목 펼치기/접기' },
    { keys: 'Arrow ↓ / ↑', action: '다음/이전 헤더로 포커스 이동' },
    { keys: 'Home / End', action: '첫 번째/마지막 헤더로 이동' },
  ],
  tabs: [
    { keys: 'Arrow ←→ / ↑↓', action: '탭 이동 및 선택(loopFocus 지원)' },
    { keys: 'Home / End', action: '첫/마지막 탭으로 이동' },
    { keys: 'Tab', action: '현재 탭 패널 내부로 이동' },
  ],
  dialog: [
    { keys: 'Escape', action: '대화상자 닫기' },
    { keys: 'Tab / Shift+Tab', action: '대화상자 내부 포커스 트랩 순환' },
  ],
  drawer: [
    { keys: 'Escape', action: '드로어 닫기' },
    { keys: 'Tab / Shift+Tab', action: '드로어 내부 포커스 유지' },
  ],
  popover: [
    { keys: 'Escape', action: '팝오버 닫고 트리거로 포커스 복귀' },
    { keys: 'Enter / Space', action: '트리거로 팝오버 열기/닫기' },
  ],
  select: [
    { keys: 'Enter / Space / ↓', action: '드롭다운 목록 열기' },
    { keys: 'Arrow ↑ / ↓', action: '항목 하이라이트 이동' },
    { keys: 'Escape', action: '선택 취소 및 목록 닫기' },
  ],
  combobox: [
    { keys: 'Arrow ↑ / ↓', action: '자동완성 항목 탐색' },
    { keys: 'Enter', action: '하이라이트 항목 선택' },
    { keys: 'Escape', action: '목록 닫기' },
  ],
  menu: [
    { keys: 'Enter / Space / ↓', action: '메뉴 열기' },
    { keys: 'Arrow ↑ / ↓', action: '메뉴 항목 이동' },
    { keys: 'Escape', action: '메뉴 닫기' },
  ],
  'pin-input': [
    { keys: '0–9 / 문자', action: '현재 칸 입력 후 다음 칸으로 자동 이동' },
    { keys: 'Backspace', action: '현재 칸 삭제 또는 이전 칸으로 이동' },
    { keys: 'Ctrl/Cmd + V', action: '여러 자리 코드 한 번에 붙여넣기' },
  ],
  slider: [
    { keys: 'Arrow ←→ / ↑↓', action: 'step 단위로 값 증감' },
    { keys: 'Home / End', action: '최솟값/최댓값으로 이동' },
  ],
  'number-input': [
    { keys: 'Arrow ↑ / ↓', action: 'step 단위로 숫자 증감' },
    { keys: 'Home / End', action: '최솟값/최댓값으로 설정' },
  ],
  'rating-group': [
    { keys: 'Arrow ←→', action: '별점 증감(allowHalf 시 0.5 단위)' },
    { keys: 'Home / End', action: '최저/최고 별점 선택' },
  ],
  'segment-group': [
    { keys: 'Arrow ←→ / ↑↓', action: '옵션 이동 및 선택' },
    { keys: 'Space', action: '현재 항목 선택' },
  ],
  pagination: [
    { keys: 'Tab', action: '페이지 버튼 간 이동' },
    { keys: 'Enter / Space', action: '해당 페이지로 이동' },
  ],
  steps: [
    { keys: 'Tab', action: '단계 트리거 및 이전/다음 버튼 이동' },
    { keys: 'Enter / Space', action: '단계 전환' },
  ],
  'tree-view': [
    { keys: 'Arrow ↑ / ↓', action: '보이는 노드 간 이동' },
    { keys: 'Arrow → / ←', action: '폴더 펼치기 / 접기' },
    { keys: 'Enter / Space', action: '노드 선택 또는 토글' },
  ],
  'date-picker': [
    { keys: 'Arrow ↑↓←→', action: '달력 날짜 셀 이동' },
    { keys: 'Enter', action: '포커스된 날짜 선택' },
    { keys: 'Escape', action: '달력 닫기' },
  ],
  listbox: [
    { keys: 'Arrow ↑ / ↓', action: '목록 항목 이동' },
    { keys: 'Enter / Space', action: '항목 선택/해제' },
  ],
};

const DEFAULT_KEYBOARD: readonly KeyboardShortcut[] = [
  { keys: 'Tab / Shift+Tab', action: '포커스 가능 요소 순차 이동' },
  { keys: 'Enter / Space', action: '주요 동작 실행 및 상태 토글' },
  { keys: 'Escape', action: '열린 레이어·선택 상태 닫기/해제' },
];

export function getKeyboardShortcuts(id: string): readonly KeyboardShortcut[] {
  return KEYBOARD_BY_ID[id] ?? DEFAULT_KEYBOARD;
}

const A11Y_BY_ID: Record<string, A11yInfo> = {
  button: {
    role: 'button',
    aria: ['aria-disabled', 'aria-busy (로딩 시)'],
    note: '아이콘만 있는 버튼은 반드시 aria-label로 동작을 명시하세요.',
  },
  checkbox: {
    role: 'checkbox',
    aria: ['aria-checked', 'aria-invalid', 'aria-required'],
    note: 'Checkbox.Label과 Checkbox.HiddenInput을 함께 사용해 클릭 영역과 스크린리더 연결을 보장합니다.',
  },
  switch: {
    role: 'switch',
    aria: ['aria-checked', 'aria-readonly', 'aria-disabled'],
    note: '즉시 적용되는 온/오프 설정에 사용하고, 폼 제출 전 체크 여부는 Checkbox를 권장합니다.',
  },
  'radio-group': {
    role: 'radiogroup / radio',
    aria: ['aria-labelledby', 'aria-checked', 'aria-orientation'],
    note: '단일 선택 그룹에는 RadioGroup.Label로 그룹 이름을 제공하세요.',
  },
  dialog: {
    role: 'dialog',
    aria: ['aria-modal="true"', 'aria-labelledby', 'aria-describedby'],
    note: 'Dialog.Title과 Dialog.Description이 자동으로 연결되며 닫힐 때 트리거로 포커스가 복귀합니다.',
  },
  drawer: {
    role: 'dialog',
    aria: ['aria-modal="true"', 'aria-labelledby'],
    note: '하단/측면 시트에도 닫기 버튼에 aria-label="닫기"를 지정하세요.',
  },
  tabs: {
    role: 'tablist / tab / tabpanel',
    aria: ['aria-selected', 'aria-controls', 'aria-orientation'],
    note: '방향키로 탭을 오갈 때 rovings tabindex로 포커스를 관리합니다.',
  },
  accordion: {
    role: 'region / button',
    aria: ['aria-expanded', 'aria-controls'],
    note: '헤더 버튼은 실제 <button> 시맨틱을 유지해 키보드 조작을 보장합니다.',
  },
  'pin-input': {
    role: 'group / textbox',
    aria: ['aria-label', 'aria-invalid', 'autocomplete="one-time-code"'],
    note: 'otp 옵션을 켜면 모바일 SMS 인증번호 자동완성이 동작합니다.',
  },
  select: {
    role: 'combobox / listbox / option',
    aria: ['aria-expanded', 'aria-activedescendant', 'aria-selected'],
    note: 'Select.HiddenSelect를 포함해 네이티브 폼 제출과 호환됩니다.',
  },
  combobox: {
    role: 'combobox / listbox',
    aria: ['aria-expanded', 'aria-autocomplete', 'aria-activedescendant'],
    note: '검색어 입력과 목록 탐색 중에도 입력창 포커스가 유지됩니다.',
  },
  slider: {
    role: 'slider',
    aria: ['aria-valuemin', 'aria-valuemax', 'aria-valuenow', 'aria-orientation'],
    note: 'Thumb에 명확한 aria-label을 제공하면 보조기기에서 값과 의미를 함께 읽습니다.',
  },
  'progress-linear': {
    role: 'progressbar',
    aria: ['aria-valuemin', 'aria-valuemax', 'aria-valuenow'],
    note: 'Progress.Label 또는 aria-label로 작업 대상을 명시하세요.',
  },
  'progress-circular': {
    role: 'progressbar',
    aria: ['aria-valuemin', 'aria-valuemax', 'aria-valuenow'],
    note: '시각적 원형 지표 외에 Progress.ValueText로 현재 수치를 함께 노출하세요.',
  },
  tooltip: {
    role: 'tooltip',
    aria: ['aria-describedby'],
    note: '클릭 가능한 핵심 정보나 긴 설명은 Tooltip 대신 Popover를 사용하세요.',
  },
  toast: {
    role: 'status / alert',
    aria: ['aria-live="polite"'],
    note: '자동으로 사라지는 알림에는 닫기 버튼과 충분한 노출 시간을 제공하세요.',
  },
};

export function getA11yInfo(id: string): A11yInfo {
  return (
    A11Y_BY_ID[id] ?? {
      role: 'Ark UI headless semantic',
      aria: ['aria-label', 'aria-disabled', 'aria-invalid'],
      note: 'Ark UI primitive가 WAI-ARIA 패턴과 data-state 속성을 자동 부여합니다.',
    }
  );
}

export function getCompoundParts(id: string): readonly string[] {
  const parts: Record<string, string[]> = exampleParts;
  return parts[id] ?? [];
}

const COMPARISONS_RAW: readonly {
  a: string;
  b: string;
  aWhen: string;
  bWhen: string;
}[] = [
  {
    a: 'dialog',
    b: 'drawer',
    aWhen: '화면 중앙에서 사용자의 결정(확인·삭제 등)이 필요할 때',
    bWhen: '모바일 바텀 시트나 측면 패널로 보조 흐름을 열 때',
  },
  {
    a: 'dialog',
    b: 'popover',
    aWhen: '배경을 가리고 흐름을 집중시켜야 할 때',
    bWhen: '트리거 근처에 가벼운 보조 정보·설정을 띄울 때',
  },
  {
    a: 'tabs',
    b: 'segment-group',
    aWhen: '서로 다른 화면/콘텐츠 패널을 전환할 때',
    bWhen: '동일한 화면에서 보기 방식·필터 옵션을 바꿀 때',
  },
  {
    a: 'select',
    b: 'combobox',
    aWhen: '항목이 적어 목록에서 바로 고를 때',
    bWhen: '항목이 많아 검색(타이핑)으로 좁혀야 할 때',
  },
  {
    a: 'select',
    b: 'listbox',
    aWhen: '공간을 아끼며 드롭다운으로 선택할 때',
    bWhen: '목록을 항상 펼쳐 보여주고 바로 선택하게 할 때',
  },
  {
    a: 'checkbox',
    b: 'switch',
    aWhen: '폼 제출 시 여러 항목 중 선택/동의 여부를 받을 때',
    bWhen: '저장 버튼 없이 즉시 켜고 끄는 설정일 때',
  },
  {
    a: 'checkbox',
    b: 'radio-group',
    aWhen: '여러 개를 동시에 선택할 수 있을 때',
    bWhen: '여러 항목 중 딱 하나만 고를 때',
  },
  {
    a: 'toast',
    b: 'callout',
    aWhen: '저장 완료처럼 잠깐 나타났다 사라지는 알림일 때',
    bWhen: '페이지 안에 계속 남아 안내해야 하는 메시지일 때',
  },
  {
    a: 'tooltip',
    b: 'popover',
    aWhen: '호버 시 한 줄짜리 짧은 보조 힌트만 보여줄 때',
    bWhen: '버튼·링크·입력창 등 상호작용 콘텐츠가 필요할 때',
  },
  {
    a: 'progress-linear',
    b: 'progress-circular',
    aWhen: '상단 바·카드 너비를 따라 진행률을 표시할 때',
    bWhen: '좁은 공간이나 대시보드 KPI 안에 원형으로 표시할 때',
  },
  {
    a: 'progress-linear',
    b: 'skeleton',
    aWhen: '진행 퍼센트(%)를 알 수 있는 작업일 때',
    bWhen: '콘텐츠 레이아웃을 미리 보여주며 로딩할 때',
  },
  {
    a: 'accordion',
    b: 'collapsible',
    aWhen: '여러 질문/섹션을 목록으로 묶어 펼치고 접을 때',
    bWhen: '단일 영역 하나만 토글로 열고 닫을 때',
  },
  {
    a: 'date-input',
    b: 'date-picker',
    aWhen: '생년월일처럼 키보드로 빠르게 숫자를 입력할 때',
    bWhen: '달력에서 요일·기간을 눈으로 보며 고를 때',
  },
  {
    a: 'pin-input',
    b: 'password-input',
    aWhen: '인증번호처럼 한 자리씩 끊어서 입력받을 때',
    bWhen: '일반 비밀번호 문자열을 한 줄로 입력받을 때',
  },
  {
    a: 'number-input',
    b: 'slider',
    aWhen: '수량·금액처럼 정확한 숫자를 입력할 때',
    bWhen: '볼륨·밝기처럼 대략적인 범위를 조절할 때',
  },
  {
    a: 'pagination',
    b: 'steps',
    aWhen: '목록 페이지 번호를 자유롭게 이동할 때',
    bWhen: '가입·결제처럼 순서가 있는 절차를 진행할 때',
  },
  {
    a: 'chips',
    b: 'tags-input',
    aWhen: '상태나 카테고리를 읽기 전용 배지로 보여줄 때',
    bWhen: '사용자가 직접 태그를 추가/삭제할 때',
  },
  {
    a: 'tree-view',
    b: 'json-tree-view',
    aWhen: '폴더/파일 등 일반 계층 구조를 탐색할 때',
    bWhen: 'JSON 객체 데이터를 그대로 시각화해 펼칠 때',
  },
];

export function getComparisons(id: string): readonly ComparisonItem[] {
  const result: ComparisonItem[] = [];
  for (const row of COMPARISONS_RAW) {
    if (row.a === id) {
      result.push({
        compareId: row.b,
        whenToUse: row.aWhen,
        otherWhenToUse: row.bWhen,
      });
    } else if (row.b === id) {
      result.push({
        compareId: row.a,
        whenToUse: row.bWhen,
        otherWhenToUse: row.aWhen,
      });
    }
  }
  return result;
}
