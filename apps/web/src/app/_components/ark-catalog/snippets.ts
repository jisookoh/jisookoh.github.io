import type { ExampleOptions } from './options';
import type { exampleLoaders } from './example-loaders';

export const frameworks = ['React', 'Vue', 'Angular', 'JavaScript', 'TypeScript'] as const;
export type Framework = (typeof frameworks)[number];

export function htmlSnippet(framework: Framework) {
  if (framework === 'Angular') return '<div #host></div>';
  return '<div id="ui-example"></div>';
}

function applyReactOptions(react: string, selected: ExampleOptions): string {
  // Only inline direct prop bindings. Keep computed props and event handlers intact.
  const source = react
    .replace(/import type \{ ExampleOptions \} from '[^']+';\n?/g, '')
    .replace(
      /export function (\w+)\(\{[\s\S]*?\}: ExampleOptions = \{\}\) \{/,
      'export function $1() {',
    );
  const direct = /\b(\w+)=\{\1\}/g;
  const body = source
    .slice(source.indexOf('export function'))
    .replace(direct, '')
    .replace(/\b\w+=/g, '');
  const declarations: string[] = [];
  for (const [name, value] of Object.entries(selected)) {
    if (value === undefined || !new RegExp('\\b' + name + '\\b').test(body)) continue;
    const type = typeof value === 'string' && body.includes(name + ' ===') ? ': string' : '';
    declarations.push(`  const ${name}${type} = ${JSON.stringify(value)};`);
  }
  const code = source.replace(direct, (binding, name: string) => {
    if (!Object.hasOwn(selected, name)) return binding;
    const value = selected[name as keyof ExampleOptions];
    const literal = JSON.stringify(value);
    const prop =
      typeof value === 'string' && !/["&<>\r\n\\]/.test(value) ? literal : '{' + literal + '}';
    return name + '=' + prop;
  });
  return declarations.length
    ? code.replace(
        /export function \w+\(\) \{/,
        (header) => header + '\n' + declarations.join('\n'),
      )
    : code;
}

export function snippet(
  framework: Framework,
  source: keyof typeof exampleLoaders,
  react: string,
  selected?: ExampleOptions,
  locale = 'ko',
) {
  const imports =
    "import { mount } from '@design-system/ui';\nimport '@design-system/ui/styles.css';";
  const options =
    locale !== 'ko'
      ? `, ${JSON.stringify(selected ?? {})}, '${locale}'`
      : selected
        ? `, ${JSON.stringify(selected)}`
        : '';
  switch (framework) {
    case 'React':
      return selected ? applyReactOptions(react, selected) : react;
    case 'Angular':
      return `import { Component, ElementRef, ViewChild, afterNextRender, DestroyRef, inject } from '@angular/core';
${imports}

@Component({
  selector: 'app-${source.replace('/', '-')}',
  standalone: true,
  templateUrl: './example.component.html',
})
export class ExampleComponent {
  @ViewChild('host') host!: ElementRef<HTMLDivElement>;

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const unmount = mount(this.host.nativeElement, '${source}'${options});
      destroy.onDestroy(unmount);
    });
  }
}`;
    case 'JavaScript':
    case 'TypeScript':
      return `${imports}

const host${framework === 'TypeScript' ? ': HTMLElement | null' : ''} = document.getElementById('ui-example');
if (!host) throw new Error('${locale === 'ko' ? '예제 영역을 찾을 수 없습니다.' : locale === 'zh' ? '找不到示例容器。' : 'Example container not found.'}');
const unmount = mount(host, '${source}'${options});

// ${locale === 'ko' ? '화면에서 제거할 때 unmount()를 호출하세요.' : locale === 'zh' ? '移除时调用 unmount()。' : 'Call unmount() on removal.'}
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    unmount();
  });
}`;
    case 'Vue':
      return `<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
${imports}

const host = ref(null);
let unmount;
onMounted(() => {
  unmount = mount(host.value, '${source}'${options});
});
onBeforeUnmount(() => unmount?.());
</script>

<template>
  <div ref="host"></div>
</template>`;
  }
}

const SIMPLE_SIZE: Record<string, string> = {
  sm: '높이 32px(글자 13px)',
  md: '높이 40px(글자 14px)',
  lg: '높이 48px(글자 16px)',
};

const SIMPLE_STYLE: Record<string, string> = {
  solid: '진한 회색(#1E1E21) 배경에 흰색(#FFFFFF) 글자로',
  outline: '흰색(#FFFFFF) 배경에 1px 테두리(#D5DEEC)로',
  ghost: '배경과 테두리 없는 투명 스타일로',
  danger: '빨간색(#EF4444) 배경에 흰색(#FFFFFF) 글자로',
  primary: '파란색(#2F86F6) 배경에 흰색(#FFFFFF) 글자로',
  success: '초록색(#16A34A) 배경에 흰색(#FFFFFF) 글자로',
  subtle: '연한 회색(#F3F3F6) 배경에 짙은 회색(#1E1E21) 글자로',
  plain: '테두리 없는 미니멀 스타일로',
  line: '선택 항목 아래 2px 파란색(#2F86F6) 밑줄이 있는 형태로',
  enclosed: '테두리(#D5DEEC)로 감싼 박스 형태로',
  pill: '둥근 알약 형태(활성 배경 #FFFFFF, 둥글기 99px)로',
  underline: '2px 파란색(#2F86F6) 밑줄 형태로',
  neutral: '기본 회색(#525A72) 톤으로',
  warning: '주황색(#F59E0B) 톤으로',
  info: '파란색(#2F86F6) 톤으로',
  error: '빨간색(#EF4444) 톤으로',
  circle: '정원형(border-radius 9999px)으로',
  rounded: '모서리 8px 둥글기로',
  square: '직각 모서리(0px)로',
  pulse: '부드럽게 깜빡이는 pulse 애니메이션으로',
  none: '애니메이션 없이 정적으로',
};

const SIMPLE_FLAGS: Record<string, string> = {
  disabled: '클릭할 수 없는 비활성 상태(투명도 0.5)로',
  isLoading: '로딩 스피너가 도는 상태로',
  readOnly: '수정할 수 없는 읽기 전용으로',
  required: '필수 입력 표시(*)와 함께',
  invalid: '빨간색(#EF4444) 테두리 오류 상태로',
  defaultChecked: '초기 선택된 상태로',
  multiple: '여러 항목을 동시에 선택 가능하게',
  collapsible: '열린 항목을 다시 눌러 모두 접을 수 있게',
  mask: '입력값을 • 기호로 가려서',
  otp: '문자 인증번호(OTP) 자동완성이 동작하게',
  blurOnComplete: '모든 자리 입력 시 자동으로 포커스가 해제되게',
  loop: '끝에서 처음으로 순환되게',
  allowHalf: '0.5점 단위(반 별) 선택이 가능하게',
  autoFocus: '열리자마자 자동 포커스되게',
  closeOnSelect: '항목을 선택하면 자동으로 닫히게',
  closeOnInteractOutside: '바깥 영역을 클릭하면 닫히게',
  defaultOpen: '처음부터 펼쳐진 상태로',
  pauseOnHover: '마우스를 올리면 일시 정지되게',
  autoFill: '빈 너비가 자동으로 채워지게',
  reverse: '반대 방향으로 이동하게',
};

export function buildSimpleAiPrompt({
  title,
  description,
  options,
}: {
  title: string;
  description?: string | undefined;
  options?: ExampleOptions | undefined;
}): string {
  const parts: string[] = [];

  if (options) {
    if (options.label) parts.push(`"${options.label}" 문구로`);
    const size = options.size ?? options.density;
    if (size && SIMPLE_SIZE[size]) parts.push(SIMPLE_SIZE[size]);
    const styleKeys = [
      options.visual,
      options.variant,
      options.tone,
      options.shape,
      options.animation,
    ];
    for (const styleKey of styleKeys) {
      if (styleKey && SIMPLE_STYLE[styleKey]) parts.push(SIMPLE_STYLE[styleKey]);
    }
    if (options.orientation === 'horizontal') parts.push('가로(row) 배치로');
    if (options.orientation === 'vertical') parts.push('세로(column) 배치로');
    if (options.count !== undefined) parts.push(`${options.count}칸(개) 구성으로`);
    if (options.min !== undefined || options.max !== undefined || options.step !== undefined) {
      const range = [
        options.min !== undefined ? `최소 ${options.min}` : '',
        options.max !== undefined ? `최대 ${options.max}` : '',
        options.step !== undefined ? `${options.step}단위` : '',
      ]
        .filter(Boolean)
        .join('·');
      if (range) parts.push(`${range} 범위로`);
    }
    if (options.value !== undefined) parts.push(`초기값 ${options.value}%로`);

    for (const [key, phrase] of Object.entries(SIMPLE_FLAGS)) {
      if (options[key as keyof ExampleOptions] === true) {
        parts.push(phrase);
      }
    }
  }

  const hint = description ? `(${description.replace(/\.$/, '')}) ` : '';
  if (parts.length > 0) {
    return `${title} UI${hint ? ` ${hint}` : ' '}를 ${parts.join(', ')} 만들어줘.`;
  }
  return `${title} UI${hint ? ` ${hint}` : ' '}를 만들어줘.`;
}

export function buildAiPrompt({
  translate,
  componentId,
  title,
  english,
  exampleTitle,
  framework,
  options,
}: {
  translate?: ((target: string) => string) | undefined;
  componentId: string;
  title: string;
  english: string;
  exampleTitle: string;
  framework: Framework;
  options?: ExampleOptions | undefined;
}): string {
  const target =
    framework === 'React'
      ? componentId === 'progress-linear' || componentId === 'progress-circular'
        ? '@repo/ui/progress'
        : `@repo/ui/${componentId}`
      : '@design-system/ui';

  if (translate) return translate(target);
  const propSummary = options
    ? Object.entries(options)
        .filter(([, value]) => value !== undefined && value !== false)
        .map(([key, value]) => (value === true ? key : `${key}=${JSON.stringify(value)}`))
        .join(', ')
    : '';

  if (propSummary) {
    return `${framework}에서 ${target}의 ${title}(${english}) 컴포넌트를 ${propSummary} 속성으로 구현해줘.`;
  }
  return `${framework}에서 ${target}의 ${title}(${english}) ${exampleTitle} UI를 구현해줘.`;
}
