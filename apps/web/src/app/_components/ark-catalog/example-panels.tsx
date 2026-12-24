'use client';

import '../../examples.css';
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import dynamic from 'next/dynamic';
import { Button } from '@repo/ui/button';
import { Checkbox } from '@repo/ui/checkbox';
import { Field } from '@repo/ui/field';
import { NumberInput } from '@repo/ui/number-input';
import { SegmentGroup } from '@repo/ui/segment-group';
import { Select, createListCollection } from '@repo/ui/select';
import { Check, CircleAlert, Copy, ChevronDown } from '@repo/ui/icons';
import { catalogStyles as styles } from './catalog.styles';

import { exampleStyles } from './example.styles';
import type { Entry } from './dictionary';
import { getExampleComponent } from './example-components';
import { getOptionSchema, resolveOptions, type ExampleOptions } from './options';
import {
  buildAiPrompt,
  buildSimpleAiPrompt,
  frameworks,
  htmlSnippet,
  snippet,
  type Framework,
} from './snippets';

const CodeEditorBlock = dynamic(
  () => import('./code-editor-block').then((mod) => mod.CodeEditorBlock),
  {
    ssr: false,
    loading: () => <div className={styles.codeSkeleton} aria-hidden="true" />,
  },
);
class ExampleBoundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };

  static getDerivedStateFromError() {
    return { error: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Ark UI example failed', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <p role="alert" className={styles.fallback}>
          <CircleAlert aria-hidden />
          예제를 실행하지 못했습니다. 초기화 후 다시 시도해 주세요.
        </p>
      );
    }
    return this.props.children;
  }
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const fallback = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (status === 'error') fallback.current?.select();
    if (status !== 'done') return;
    const timer = setTimeout(() => setStatus('idle'), 1800);
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }
  return (
    <>
      <Button size="sm" className={styles.copy} onClick={copy} disabled={!text}>
        {status === 'done' ? <Check aria-hidden size={16} /> : <Copy aria-hidden size={16} />}
        <span aria-live="polite">{status === 'done' ? '복사 완료' : label}</span>
      </Button>
      {status === 'error' && (
        <div className={styles.manual}>
          <p role="alert">자동 복사가 차단됐습니다. 선택된 코드를 직접 복사하세요.</p>
          <textarea
            aria-label="직접 복사할 코드"
            readOnly
            ref={fallback}
            value={text}
            onFocus={(event) => event.target.select()}
          />
        </div>
      )}
    </>
  );
}

function OptionSelect({
  label,
  value,
  items,
  onChange,
}: {
  label: string;
  value: string;
  items: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  const collection = useMemo(() => createListCollection({ items: [...items] }), [items]);
  return (
    <Select.Root
      size="sm"
      collection={collection}
      value={[value]}
      onValueChange={({ value: next }) => {
        if (next[0]) onChange(next[0]);
      }}
    >
      <Select.Label>{label}</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText />
          <Select.Indicator>
            <ChevronDown aria-hidden />
          </Select.Indicator>
        </Select.Trigger>
      </Select.Control>
      <Select.Positioner>
        <Select.Content>
          <Select.List>
            {items.map((item) => (
              <Select.Item key={item.value} item={item}>
                <Select.ItemText>{item.label}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check aria-hidden />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.List>
        </Select.Content>
      </Select.Positioner>
      <Select.HiddenSelect />
    </Select.Root>
  );
}

const sourceCache = new Map<string, string>();

function SourcePanel({
  entry,
  example,
  framework,
  options,
}: {
  entry: Entry;
  options: ExampleOptions | undefined;
  example: Entry['examples'][number];
  framework: Framework;
}) {
  const [source, setSource] = useState(() => sourceCache.get(example.source) ?? '');
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (framework !== 'React') return;
    const cached = sourceCache.get(example.source);
    if (cached !== undefined) {
      setSource(cached);
      return;
    }
    const controller = new AbortController();
    fetch('/catalog/' + example.source + '.txt', { signal: controller.signal })
      .then((response) => {
        if (!response.ok || !response.headers.get('content-type')?.includes('text/plain'))
          throw new Error();
        return response.text();
      })
      .then((value) => {
        const trimmed = value.trim();
        sourceCache.set(example.source, trimmed);
        if (!controller.signal.aborted) setSource(trimmed);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [example.source, framework, retry]);
  const hasHtml =
    framework === 'Angular' || framework === 'JavaScript' || framework === 'TypeScript';
  const code = snippet(framework, example.source, source, options);
  const simplePrompt = buildSimpleAiPrompt({
    title: entry.title,
    description: entry.description,
    options,
  });
  const prompt = buildAiPrompt({
    componentId: entry.id,
    title: entry.title,
    english: entry.english,
    exampleTitle: example.title,
    framework,
    options,
  });
  return (
    <>
      <div className={styles.tools}>
        <span>
          {framework === 'React'
            ? '프로젝트 내 TSX 파일'
            : framework === 'Angular'
              ? 'Angular 17+ · 독립 컴포넌트'
              : framework === 'Vue'
                ? 'Vue 3 · 단일 파일 컴포넌트'
                : framework === 'TypeScript'
                  ? 'Vite · TypeScript 모듈'
                  : 'Vite · JavaScript 모듈'}
        </span>
        <CopyButton label="코드 복사" text={code} />
      </div>
      {failed ? (
        <Button
          onClick={() => {
            setFailed(false);
            setRetry((v) => v + 1);
          }}
        >
          코드 다시 불러오기
        </Button>
      ) : code ? (
        <CodeEditorBlock label={framework + ' 예제 코드'} code={code} />
      ) : (
        <div className={styles.codeSkeleton} role="status" aria-label="코드를 불러오는 중…" />
      )}
      {hasHtml && (
        <>
          <div className={styles.tools}>
            <span>HTML</span>
            <CopyButton label="HTML 복사" text={htmlSnippet(framework)} />
          </div>
          <CodeEditorBlock label="HTML 예제 코드" code={htmlSnippet(framework)} />
        </>
      )}
      <div className={styles.promptGrid}>
        <div className={styles.simplePromptCard}>
          <span className={styles.simplePromptBadge}>AI한테 이렇게 말해요</span>
          <p className={styles.simplePromptText}>{simplePrompt}</p>
          <CopyButton label="문장 복사" text={simplePrompt} />
        </div>
        <div className={styles.setup}>
          <div className={styles.tools}>
            <strong>디자인 시스템용 프롬프트</strong>
            <CopyButton label="프롬프트 복사" text={prompt} />
          </div>
          <p className={styles.promptBox}>{prompt}</p>
        </div>
      </div>
    </>
  );
}

interface PanelProps {
  entry: Entry;
  example: Entry['examples'][number];
  selectedOptions: ExampleOptions;
}
type SelectExample = (id: string, options?: ExampleOptions, defaults?: ExampleOptions) => void;

export function ExamplePicker({
  entry,
  example,
  select,
}: Omit<PanelProps, 'selectedOptions'> & { select: SelectExample }) {
  const collection = useMemo(
    () =>
      createListCollection({
        items: entry.examples.map((item) => ({ label: item.title, value: item.id })),
      }),
    [entry.examples],
  );
  return (
    <Select.Root
      collection={collection}
      value={[example.id]}
      onValueChange={({ value }) => {
        if (value[0]) select(value[0]);
      }}
    >
      <Select.Label>기능 예제 · {entry.examples.length}개</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="예제 선택" />
          <Select.Indicator>
            <ChevronDown aria-hidden />
          </Select.Indicator>
        </Select.Trigger>
      </Select.Control>
      <Select.Positioner>
        <Select.Content>
          <Select.List>
            {collection.items.map((item) => (
              <Select.Item key={item.value} item={item}>
                <Select.ItemText>{item.label}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check aria-hidden />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.List>
        </Select.Content>
      </Select.Positioner>
      <Select.HiddenSelect />
    </Select.Root>
  );
}

export function PreviewBody({
  example,
  selectedOptions,
  revision,
  select,
}: Omit<PanelProps, 'entry'> & { revision: number; select: SelectExample }) {
  const schema = getOptionSchema(example.source);
  const defaults = schema?.defaults;
  const options = resolveOptions(schema, selectedOptions);
  function updateOptions(patch: ExampleOptions) {
    select(example.id, resolveOptions(schema, { ...options, ...patch }), defaults);
  }
  const Demo = getExampleComponent(example.source);
  return (
    <>
      {schema && (
        <div className={styles.optionPanel}>
          <div className={styles.optionHeader}>
            <strong>속성</strong>
            <span>{schema.scope}</span>
          </div>
          {(schema.selects.length > 0 || (schema.numbers?.length ?? 0) > 0 || schema.hasLabel) && (
            <div className={styles.optionGrid}>
              {schema.selects.map((selectDef) => (
                <OptionSelect
                  key={selectDef.key}
                  label={schema.bindings?.[selectDef.key] ?? selectDef.label}
                  value={String(options[selectDef.key] ?? selectDef.items[0]?.value ?? '')}
                  items={selectDef.items}
                  onChange={(value) => {
                    updateOptions({ [selectDef.key]: value });
                  }}
                />
              ))}
              {schema.numbers?.map((numDef) => (
                <NumberInput.Root
                  key={numDef.key}
                  size="sm"
                  min={numDef.min}
                  max={numDef.max}
                  step={numDef.step ?? 1}
                  value={String(options[numDef.key] ?? numDef.min)}
                  onValueChange={({ valueAsNumber }) => {
                    if (!Number.isNaN(valueAsNumber)) {
                      updateOptions({ [numDef.key]: valueAsNumber });
                    }
                  }}
                >
                  <NumberInput.Label>{numDef.label}</NumberInput.Label>
                  <NumberInput.Control>
                    <NumberInput.Input />
                    <NumberInput.IncrementTrigger />
                    <NumberInput.DecrementTrigger />
                  </NumberInput.Control>
                </NumberInput.Root>
              ))}
              {schema.hasLabel && (
                <Field.Root size="sm">
                  <Field.Label>
                    텍스트 <code>{schema.bindings?.label ?? 'label'}</code>
                  </Field.Label>
                  <Field.Input
                    value={options.label ?? ''}
                    onChange={(event) => {
                      const label = event.currentTarget.value;
                      updateOptions({ label });
                    }}
                  />
                </Field.Root>
              )}
            </div>
          )}
          {schema.toggles.length > 0 && (
            <div className={styles.optionToggles}>
              {schema.toggles.map((item) => (
                <Checkbox.Root
                  size="sm"
                  key={item.key}
                  checked={options[item.key] ?? false}
                  onCheckedChange={({ checked }) => updateOptions({ [item.key]: checked === true })}
                >
                  <Checkbox.Control>
                    <Checkbox.Indicator>
                      <Check aria-hidden />
                    </Checkbox.Indicator>
                  </Checkbox.Control>
                  <Checkbox.Label>
                    {schema.bindings?.[item.key]
                      ? `${item.label.split(' (')[0]} (${schema.bindings[item.key]})`
                      : item.label}
                  </Checkbox.Label>
                  <Checkbox.HiddenInput />
                </Checkbox.Root>
              ))}
            </div>
          )}
        </div>
      )}
      <div className={styles.stage}>
        <div className={styles.preview + ' ' + exampleStyles}>
          <ExampleBoundary key={example.source + revision}>
            <Suspense fallback={<p role="status">예제 불러오는 중…</p>}>
              <Demo
                key={[
                  options.defaultChecked,
                  options.defaultOpen,
                  options.count,
                  options.multiple,
                ].join(':')}
                {...(defaults ? options : {})}
              />
            </Suspense>
          </ExampleBoundary>
        </div>
      </div>
    </>
  );
}

export function CodePane({ entry, example, selectedOptions }: PanelProps) {
  const schema = getOptionSchema(example.source);
  const [framework, setFramework] = useState<Framework>(() => {
    try {
      const preference = localStorage.getItem('catalog-framework');
      const saved = frameworks.find((value) => value === preference);
      return saved ?? 'React';
    } catch {
      return 'React';
    }
  });
  return (
    <section className={styles.pane}>
      <h2>사용 코드</h2>
      <SegmentGroup.Root
        aria-label="프레임워크"
        className={styles.tabList}
        orientation="horizontal"
        value={framework}
        onValueChange={({ value }) => {
          const next = frameworks.find((name) => name === value);
          if (next) {
            setFramework(next);
            try {
              localStorage.setItem('catalog-framework', next);
            } catch {}
          }
        }}
      >
        {frameworks.map((name) => (
          <SegmentGroup.Item key={name} value={name}>
            <SegmentGroup.ItemControl />
            <SegmentGroup.ItemText>{name}</SegmentGroup.ItemText>
            <SegmentGroup.ItemHiddenInput />
          </SegmentGroup.Item>
        ))}
        <SegmentGroup.Indicator />
      </SegmentGroup.Root>
      <SourcePanel
        key={example.source + framework}
        entry={entry}
        example={example}
        framework={framework}
        options={schema ? resolveOptions(schema, selectedOptions) : undefined}
      />
    </section>
  );
}
