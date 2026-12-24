export interface ExampleOptions {
  size?: 'sm' | 'md' | 'lg';
  variant?:
    | 'outline'
    | 'subtle'
    | 'plain'
    | 'line'
    | 'enclosed'
    | 'pill'
    | 'underline'
    | 'solid'
    | 'neutral'
    | 'success'
    | 'warning'
    | 'danger';
  visual?: 'solid' | 'outline' | 'ghost' | 'danger' | 'primary' | 'success';
  tone?: 'success' | 'error' | 'warning' | 'info' | 'danger';
  shape?: 'circle' | 'rounded' | 'square';
  animation?: 'none' | 'pulse';
  density?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  isLoading?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  defaultChecked?: boolean;
  label?: string;
  orientation?: 'horizontal' | 'vertical';
  swipeDirection?: 'down' | 'start' | 'end';
  fixed?: 'none' | 'left' | 'right' | 'both';
  placement?:
    | 'top'
    | 'top-start'
    | 'top-end'
    | 'bottom'
    | 'bottom-start'
    | 'bottom-end'
    | 'left'
    | 'left-start'
    | 'left-end'
    | 'right'
    | 'right-start'
    | 'right-end';
  itemDisabled?: boolean;
  multiple?: boolean;
  collapsible?: boolean;
  mask?: boolean;
  otp?: boolean;
  blurOnComplete?: boolean;
  loop?: boolean;
  allowHalf?: boolean;
  count?: number;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  autoFocus?: boolean;
  closeOnSelect?: boolean;
  closeOnInteractOutside?: boolean;
  defaultOpen?: boolean;
  pauseOnHover?: boolean;
  autoFill?: boolean;
  reverse?: boolean;
}

export interface SelectOptionDef {
  key:
    | 'size'
    | 'variant'
    | 'visual'
    | 'tone'
    | 'shape'
    | 'animation'
    | 'density'
    | 'orientation'
    | 'swipeDirection'
    | 'fixed'
    | 'placement';
  label: string;
  items: readonly { value: string; label: string }[];
}

export interface NumberOptionDef {
  key: 'count' | 'min' | 'max' | 'step' | 'value';
  label: string;
  min: number;
  max: number;
  step?: number;
}

export interface ToggleOptionDef {
  key:
    | 'disabled'
    | 'isLoading'
    | 'readOnly'
    | 'required'
    | 'invalid'
    | 'defaultChecked'
    | 'itemDisabled'
    | 'multiple'
    | 'collapsible'
    | 'mask'
    | 'otp'
    | 'blurOnComplete'
    | 'loop'
    | 'allowHalf'
    | 'autoFocus'
    | 'closeOnSelect'
    | 'closeOnInteractOutside'
    | 'defaultOpen'
    | 'pauseOnHover'
    | 'autoFill'
    | 'reverse';
  label: string;
}

export interface OptionSchema {
  scope: string;
  bindings?: Partial<Record<keyof ExampleOptions, string>>;
  defaults: ExampleOptions;
  selects: readonly SelectOptionDef[];
  numbers?: readonly NumberOptionDef[];
  hasLabel?: boolean;
  toggles: readonly ToggleOptionDef[];
}

const SIZE_ITEMS = [
  { value: 'sm', label: '작게 (sm)' },
  { value: 'md', label: '보통 (md)' },
  { value: 'lg', label: '크게 (lg)' },
] as const;

const ORIENTATION_ITEMS = [
  { value: 'vertical', label: '세로 (vertical)' },
  { value: 'horizontal', label: '가로 (horizontal)' },
] as const;

const PLACEMENT_ITEMS = [
  { value: 'top', label: '위 (top)' },
  { value: 'top-start', label: '위 시작 (top-start)' },
  { value: 'top-end', label: '위 끝 (top-end)' },
  { value: 'bottom', label: '아래 (bottom)' },
  { value: 'bottom-start', label: '아래 시작 (bottom-start)' },
  { value: 'bottom-end', label: '아래 끝 (bottom-end)' },
  { value: 'left', label: '왼쪽 (left)' },
  { value: 'left-start', label: '왼쪽 시작 (left-start)' },
  { value: 'left-end', label: '왼쪽 끝 (left-end)' },
  { value: 'right', label: '오른쪽 (right)' },
  { value: 'right-start', label: '오른쪽 시작 (right-start)' },
  { value: 'right-end', label: '오른쪽 끝 (right-end)' },
] as const;

const placementSelect: SelectOptionDef = {
  key: 'placement',
  label: '위치 · placement',
  items: PLACEMENT_ITEMS,
};

const SWIPE_DIRECTION_ITEMS = [
  { value: 'down', label: '하단 (down)' },
  { value: 'start', label: '왼쪽 (start)' },
  { value: 'end', label: '오른쪽 (end)' },
] as const;

const swipeDirectionSelect: SelectOptionDef = {
  key: 'swipeDirection',
  label: '방향 · swipeDirection',
  items: SWIPE_DIRECTION_ITEMS,
};

const FIXED_ITEMS = [
  { value: 'none', label: '없음 (none)' },
  { value: 'left', label: '왼쪽 고정 (left)' },
  { value: 'right', label: '오른쪽 고정 (right)' },
  { value: 'both', label: '양쪽 고정 (both)' },
] as const;

const fixedSelect: SelectOptionDef = {
  key: 'fixed',
  label: '열 고정 · fixed',
  items: FIXED_ITEMS,
};

const sizeSelect: SelectOptionDef = { key: 'size', label: '크기 · size', items: SIZE_ITEMS };

const variantSelect = (values: readonly string[]): SelectOptionDef => ({
  key: 'variant',
  label: '형태 · variant',
  items: values.map((value) => ({ value, label: value })),
});

const orientationSelect: SelectOptionDef = {
  key: 'orientation',
  label: '방향 · orientation',
  items: ORIENTATION_ITEMS,
};

const T = {
  disabled: { key: 'disabled', label: '비활성 (disabled)' },
  isLoading: { key: 'isLoading', label: '로딩 (isLoading)' },
  readOnly: { key: 'readOnly', label: '읽기 전용 (readOnly)' },
  required: { key: 'required', label: '필수 (required)' },
  invalid: { key: 'invalid', label: '오류 (invalid)' },
  defaultChecked: { key: 'defaultChecked', label: '초기 선택 (defaultChecked)' },
  itemDisabled: { key: 'itemDisabled', label: '항목 비활성' },
  multiple: { key: 'multiple', label: '다중 선택 (multiple)' },
  collapsible: { key: 'collapsible', label: '모두 접기 (collapsible)' },
  mask: { key: 'mask', label: '마스킹 (mask)' },
  otp: { key: 'otp', label: 'OTP 자동완성 (otp)' },
  blurOnComplete: { key: 'blurOnComplete', label: '완료 시 포커스 해제' },
  loop: { key: 'loop', label: '순환 (loop)' },
  allowHalf: { key: 'allowHalf', label: '반별 허용 (allowHalf)' },
  autoFocus: { key: 'autoFocus', label: '자동 포커스 (autoFocus)' },
  closeOnSelect: { key: 'closeOnSelect', label: '선택 시 닫기' },
  closeOnInteractOutside: { key: 'closeOnInteractOutside', label: '바깥 클릭 시 닫기' },
  defaultOpen: { key: 'defaultOpen', label: '기본 열림 (defaultOpen)' },
  pauseOnHover: { key: 'pauseOnHover', label: '상호작용 시 일시정지' },
  autoFill: { key: 'autoFill', label: '자동 채움 (autoFill)' },
  reverse: { key: 'reverse', label: '역방향 (reverse)' },
} as const satisfies Record<string, ToggleOptionDef>;

const schemas: Record<string, OptionSchema> = {
  'code-editor/basic': {
    scope: 'CodeEditor.View',
    bindings: { label: 'label' },
    defaults: { label: '인사 예제' },
    selects: [],
    toggles: [],
    hasLabel: true,
  },
  'button/basic': {
    scope: 'Button',
    defaults: { size: 'md', visual: 'solid', disabled: false, isLoading: false, label: '저장하기' },
    selects: [
      sizeSelect,
      {
        key: 'visual',
        label: '형태 · visual',
        items: ['solid', 'outline', 'ghost', 'danger', 'primary', 'success'].map((value) => ({
          value,
          label: value,
        })),
      },
    ],
    hasLabel: true,
    toggles: [T.disabled, T.isLoading],
  },
  'checkbox/basic': {
    scope: 'Checkbox.Root',
    defaults: {
      size: 'md',
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      defaultChecked: true,
      label: '이메일 알림',
    },
    selects: [sizeSelect],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly, T.required, T.invalid, T.defaultChecked],
  },
  'switch/basic': {
    scope: 'Switch.Root',
    defaults: {
      size: 'md',
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      defaultChecked: false,
      label: '알림 받기',
    },
    selects: [sizeSelect],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly, T.required, T.invalid, T.defaultChecked],
  },
  'radio-group/basic': {
    scope: 'RadioGroup.Root',
    bindings: { itemDisabled: 'RadioGroup.Item.disabled' },
    defaults: {
      size: 'md',
      disabled: false,
      readOnly: false,
      required: false,
      orientation: 'vertical',
      itemDisabled: false,
      label: '프레임워크',
    },
    selects: [sizeSelect, orientationSelect],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly, T.required, T.itemDisabled],
  },
  'pin-input/basic': {
    scope: 'PinInput.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      count: 4,
      mask: false,
      otp: true,
      blurOnComplete: false,
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      label: '인증번호',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    numbers: [{ key: 'count', label: '자릿수 · count', min: 3, max: 8, step: 1 }],
    hasLabel: true,
    toggles: [T.mask, T.otp, T.blurOnComplete, T.disabled, T.readOnly, T.required, T.invalid],
  },
  'password-input/basic': {
    scope: 'PasswordInput.Root',
    defaults: {
      size: 'md',
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      label: '비밀번호',
    },
    selects: [sizeSelect],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly, T.required, T.invalid],
  },
  'number-input/basic': {
    scope: 'NumberInput.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      min: 0,
      max: 100,
      step: 1,
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      label: '수량',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    numbers: [
      { key: 'min', label: '최소 · min', min: -100, max: 100, step: 1 },
      { key: 'max', label: '최대 · max', min: 1, max: 1000, step: 10 },
      { key: 'step', label: '단계 · step', min: 1, max: 50, step: 1 },
    ],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly, T.required, T.invalid],
  },
  'field/input': {
    scope: 'Field.Root',
    defaults: {
      size: 'md',
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      label: '이메일',
    },
    selects: [sizeSelect],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly, T.required, T.invalid],
  },
  'fieldset/basic': {
    scope: 'Fieldset.Root',
    defaults: { size: 'md', disabled: false, invalid: false, label: '기본 정보' },
    selects: [sizeSelect],
    hasLabel: true,
    toggles: [T.disabled, T.invalid],
  },
  'select/basic': {
    scope: 'Select.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      multiple: false,
      closeOnSelect: true,
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      label: '프레임워크',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.multiple, T.closeOnSelect, T.disabled, T.readOnly, T.required, T.invalid],
  },
  'combobox/basic': {
    scope: 'Combobox.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      multiple: false,
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      label: '과일 검색',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.multiple, T.disabled, T.readOnly, T.required, T.invalid],
  },
  'tags-input/basic': {
    scope: 'TagsInput.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      label: '태그',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly, T.required, T.invalid],
  },
  'editable/basic': {
    scope: 'Editable.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      disabled: false,
      readOnly: false,
      autoFocus: false,
      label: '제목',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly, T.autoFocus],
  },
  'slider/basic': {
    scope: 'Slider.Root',
    defaults: {
      size: 'md',
      variant: 'solid',
      orientation: 'horizontal',
      min: 0,
      max: 100,
      step: 1,
      disabled: false,
      readOnly: false,
      label: '볼륨',
    },
    selects: [sizeSelect, variantSelect(['solid', 'subtle']), orientationSelect],
    numbers: [
      { key: 'min', label: '최소 · min', min: 0, max: 50, step: 5 },
      { key: 'max', label: '최대 · max', min: 50, max: 500, step: 10 },
      { key: 'step', label: '단계 · step', min: 1, max: 25, step: 1 },
    ],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly],
  },
  'angle-slider/basic': {
    scope: 'AngleSlider.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      step: 1,
      disabled: false,
      readOnly: false,
      label: '각도',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    numbers: [{ key: 'step', label: '단계 · step', min: 1, max: 45, step: 5 }],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly],
  },
  'rating-group/basic': {
    scope: 'RatingGroup.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      count: 5,
      allowHalf: false,
      disabled: false,
      readOnly: false,
      required: false,
      label: '평점',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    numbers: [{ key: 'count', label: '개수 · count', min: 3, max: 10, step: 1 }],
    hasLabel: true,
    toggles: [T.allowHalf, T.disabled, T.readOnly, T.required],
  },
  'color-picker/basic': {
    scope: 'ColorPicker.Root',
    defaults: { size: 'md', variant: 'outline', disabled: false, readOnly: false, label: '색상' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly],
  },
  'date-input/basic': {
    scope: 'DateInput.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      disabled: false,
      readOnly: false,
      required: false,
      invalid: false,
      label: '날짜',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly, T.required, T.invalid],
  },
  'date-picker/basic': {
    scope: 'DatePicker.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      disabled: false,
      readOnly: false,
      label: '날짜 선택',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly],
  },
  'signature-pad/basic': {
    scope: 'SignaturePad.Root',
    defaults: { size: 'md', variant: 'outline', disabled: false, readOnly: false, label: '서명' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.disabled, T.readOnly],
  },
  'file-upload/basic': {
    scope: 'FileUpload.Root',
    defaults: { size: 'md', variant: 'outline', disabled: false, label: '파일 선택' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.disabled],
  },
  'toggle/basic': {
    scope: 'Toggle.Root',
    bindings: { defaultChecked: 'defaultPressed', label: 'aria-label' },
    defaults: { size: 'md', disabled: false, defaultChecked: false, label: '굵게' },
    selects: [sizeSelect],
    hasLabel: true,
    toggles: [T.disabled, T.defaultChecked],
  },
  'toggle-group/basic': {
    scope: 'ToggleGroup.Root',
    defaults: { size: 'md', orientation: 'horizontal', multiple: false, disabled: false },
    selects: [sizeSelect, orientationSelect],
    toggles: [T.multiple, T.disabled],
  },
  'segment-group/basic': {
    scope: 'SegmentGroup.Root',
    defaults: {
      size: 'md',
      variant: 'pill',
      orientation: 'horizontal',
      disabled: false,
      readOnly: false,
    },
    selects: [sizeSelect, variantSelect(['pill', 'underline']), orientationSelect],
    toggles: [T.disabled, T.readOnly],
  },
  'accordion/basic': {
    scope: 'Accordion.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      orientation: 'vertical',
      collapsible: true,
      multiple: false,
      disabled: false,
    },
    selects: [sizeSelect, variantSelect(['outline', 'plain']), orientationSelect],
    toggles: [T.collapsible, T.multiple, T.disabled],
  },
  'collapsible/basic': {
    scope: 'Collapsible.Root',
    defaults: { size: 'md', variant: 'outline', disabled: false, defaultOpen: false },
    selects: [sizeSelect, variantSelect(['outline', 'plain'])],
    toggles: [T.disabled, T.defaultOpen],
  },
  'tabs/basic': {
    scope: 'Tabs.Root',
    bindings: { loop: 'loopFocus' },
    defaults: { size: 'md', variant: 'line', orientation: 'horizontal', loop: true },
    selects: [sizeSelect, variantSelect(['line', 'enclosed']), orientationSelect],
    toggles: [T.loop],
  },
  'pagination/basic': {
    scope: 'Pagination.Root',
    defaults: { size: 'md', variant: 'outline', count: 50 },
    selects: [sizeSelect, variantSelect(['outline', 'plain'])],
    numbers: [{ key: 'count', label: '전체 항목 · count', min: 10, max: 200, step: 10 }],
    toggles: [],
  },
  'steps/basic': {
    scope: 'Steps.Root',
    defaults: { size: 'md', variant: 'line', orientation: 'horizontal' },
    selects: [sizeSelect, variantSelect(['line', 'enclosed']), orientationSelect],
    toggles: [],
  },
  'progress-linear/basic': {
    scope: 'Progress.Root',
    defaults: { size: 'md', variant: 'neutral', value: 60 },
    selects: [sizeSelect, variantSelect(['neutral', 'success', 'warning', 'danger'])],
    numbers: [{ key: 'value', label: '진행률 · value', min: 0, max: 100, step: 10 }],
    toggles: [],
  },
  'progress-circular/basic': {
    scope: 'Progress.Root',
    defaults: { size: 'md', variant: 'neutral', value: 65 },
    selects: [sizeSelect, variantSelect(['neutral', 'success', 'warning', 'danger'])],
    numbers: [{ key: 'value', label: '진행률 · value', min: 0, max: 100, step: 10 }],
    toggles: [],
  },
  'avatar/basic': {
    scope: 'Avatar.Root',
    defaults: { size: 'md', shape: 'circle', label: '민지' },
    selects: [
      sizeSelect,
      {
        key: 'shape',
        label: '모양 · shape',
        items: [
          { value: 'circle', label: '원형 (circle)' },
          { value: 'rounded', label: '둥근 사각형 (rounded)' },
        ],
      },
    ],
    hasLabel: true,
    toggles: [],
  },
  'chips/basic': {
    scope: 'Chips',
    defaults: { size: 'md', tone: 'info', label: '완료' },
    selects: [
      sizeSelect,
      {
        key: 'tone',
        label: '색조 · tone',
        items: ['info', 'success', 'warning', 'error'].map((value) => ({ value, label: value })),
      },
    ],
    hasLabel: true,
    toggles: [],
  },
  'skeleton/basic': {
    scope: 'Skeleton',
    defaults: { shape: 'rounded', animation: 'pulse' },
    selects: [
      {
        key: 'shape',
        label: '모양 · shape',
        items: ['rounded', 'square', 'circle'].map((value) => ({ value, label: value })),
      },
      {
        key: 'animation',
        label: '애니메이션 · animation',
        items: ['pulse', 'none'].map((value) => ({ value, label: value })),
      },
    ],
    toggles: [],
  },
  'callout/basic': {
    scope: 'Callout.Root',
    defaults: { size: 'md', visual: 'outline', tone: 'info', label: '안내 메시지' },
    selects: [
      sizeSelect,
      {
        key: 'visual',
        label: '형태 · visual',
        items: ['outline', 'solid'].map((value) => ({ value, label: value })),
      },
      {
        key: 'tone',
        label: '색조 · tone',
        items: ['info', 'success', 'warning', 'danger'].map((value) => ({ value, label: value })),
      },
    ],
    hasLabel: true,
    toggles: [],
  },
  'toast/basic': {
    scope: 'Toaster',
    bindings: { tone: 'toaster.create.type', label: 'toaster.create.title' },
    defaults: { size: 'md', variant: 'solid', tone: 'info', label: '저장되었습니다' },
    selects: [
      sizeSelect,
      variantSelect(['solid', 'subtle']),
      {
        key: 'tone',
        label: '유형 · type',
        items: [
          { value: 'info', label: 'info (안내)' },
          { value: 'success', label: 'success (성공)' },
          { value: 'warning', label: 'warning (경고)' },
          { value: 'error', label: 'error (오류)' },
        ],
      },
    ],
    hasLabel: true,
    toggles: [],
  },
  'table/basic': {
    scope: 'Table.Root',
    bindings: { fixed: 'Table.HeaderCell / Cell.fixed' },
    defaults: { size: 'md', fixed: 'none' },
    selects: [sizeSelect, fixedSelect],
    toggles: [],
  },
  'dialog/basic': {
    scope: 'Dialog.Root',
    defaults: { size: 'md', closeOnInteractOutside: true, label: '대화상자 열기' },
    selects: [sizeSelect],
    hasLabel: true,
    toggles: [T.closeOnInteractOutside],
  },
  'drawer/basic': {
    scope: 'Drawer.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      swipeDirection: 'down',
      closeOnInteractOutside: true,
      label: '드로어 열기',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle']), swipeDirectionSelect],
    hasLabel: true,
    toggles: [T.closeOnInteractOutside],
  },
  'popover/basic': {
    scope: 'Popover.Root',
    defaults: {
      size: 'md',
      variant: 'outline',
      closeOnInteractOutside: true,
      label: '팝오버 열기',
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [T.closeOnInteractOutside],
  },
  'tooltip/basic': {
    scope: 'Tooltip.Root',
    bindings: { placement: 'positioning.placement' },
    defaults: { size: 'md', variant: 'solid', placement: 'top', label: '마우스를 올려보세요' },
    selects: [sizeSelect, variantSelect(['solid', 'subtle']), placementSelect],
    hasLabel: true,
    toggles: [],
  },
  'hover-card/basic': {
    scope: 'HoverCard.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
  'floating-panel/basic': {
    scope: 'FloatingPanel.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
  'menu/basic': {
    scope: 'Menu.Root',
    defaults: { size: 'md', variant: 'outline', closeOnSelect: true },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [T.closeOnSelect],
  },
  'navigation-menu/basic': {
    scope: 'NavigationMenu.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
  'listbox/basic': {
    scope: 'Listbox.Root',
    bindings: { multiple: 'selectionMode' },
    defaults: { size: 'md', variant: 'outline', multiple: false, disabled: false },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [T.multiple, T.disabled],
  },
  'tree-view/basic': {
    scope: 'TreeView.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
  'toc/basic': {
    scope: 'Toc.Root',
    defaults: { size: 'md' },
    selects: [sizeSelect],
    toggles: [],
  },
  'scroll-area/basic': {
    scope: 'ScrollArea.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
  'splitter/basic': {
    scope: 'Splitter.Root',
    defaults: { density: 'md', variant: 'outline', orientation: 'horizontal' },
    selects: [
      { key: 'density', label: '밀도 · density', items: SIZE_ITEMS },
      variantSelect(['outline', 'subtle']),
      orientationSelect,
    ],
    toggles: [],
  },
  'carousel/basic': {
    scope: 'Carousel.Root',
    defaults: { size: 'md', variant: 'outline', orientation: 'horizontal', loop: false },
    selects: [sizeSelect, variantSelect(['outline', 'subtle']), orientationSelect],
    toggles: [T.loop],
  },
  'marquee/basic': {
    scope: 'Marquee.Root',
    bindings: { pauseOnHover: 'pauseOnInteraction' },
    defaults: {
      size: 'md',
      variant: 'outline',
      pauseOnHover: false,
      autoFill: false,
      reverse: false,
    },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [T.pauseOnHover, T.autoFill, T.reverse],
  },
  'image-cropper/basic': {
    scope: 'ImageCropper.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
  'qr-code/basic': {
    scope: 'QrCode.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
  'clipboard/basic': {
    scope: 'Clipboard.Root',
    defaults: { size: 'md', variant: 'outline', label: '링크 복사' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    hasLabel: true,
    toggles: [],
  },
  'timer/basic': {
    scope: 'Timer.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
  'tour/basic': {
    scope: 'Tour.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
  'swap/basic': {
    scope: 'Swap.Root',
    defaults: { size: 'md' },
    selects: [sizeSelect],
    toggles: [],
  },
  'json-tree-view/basic': {
    scope: 'JsonTreeView.Root',
    defaults: { size: 'md', variant: 'outline' },
    selects: [sizeSelect, variantSelect(['outline', 'subtle'])],
    toggles: [],
  },
};

export function getOptionSchema(source: string): OptionSchema | undefined {
  return schemas[source];
}

export function defaultOptions(source: string): ExampleOptions | undefined {
  return schemas[source]?.defaults;
}

// Only apply controls advertised by this example, including for shared URLs.
export function resolveOptions(
  schema: OptionSchema | undefined,
  input: ExampleOptions = {},
): ExampleOptions {
  if (!schema) return {};
  const result = { ...schema.defaults };
  for (const { key, items } of schema.selects) {
    const value = input[key];
    if (items.some((item) => item.value === value)) Object.assign(result, { [key]: value });
  }
  for (const { key } of schema.toggles) {
    const value = input[key];
    if (typeof value === 'boolean') result[key] = value;
  }
  for (const { key, min, max } of schema.numbers ?? []) {
    const value = input[key];
    if (typeof value === 'number' && Number.isFinite(value)) {
      result[key] = Math.min(max, Math.max(min, Math.round(value)));
    }
  }
  if (result.min !== undefined && result.max !== undefined && result.min >= result.max) {
    result.min = result.max - 1;
  }
  if (schema.hasLabel && typeof input.label === 'string') result.label = input.label;
  return result;
}
