'use client';
import { useLocale, useTranslations } from 'next-intl';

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
import { getExample } from './example-components';
import { type OptionSchema, resolveOptions, type ExampleOptions } from './options';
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
class ExampleBoundary extends Component<
  { children: ReactNode; message: string },
  { error: boolean }
> {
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
          {this.props.message}
        </p>
      );
    }
    return this.props.children;
  }
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const t = useTranslations('page');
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
        <span aria-live="polite">{status === 'done' ? t('copied') : label}</span>
      </Button>
      {status === 'error' && (
        <div className={styles.manual}>
          <p role="alert">{t('manual')}</p>
          <textarea
            aria-label={t('codeLabel')}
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
  const t = useTranslations('page');
  const locale = useLocale();
  const sourceKey = locale === 'ko' ? example.source : locale + '/' + example.source;
  const [source, setSource] = useState(() => sourceCache.get(sourceKey) ?? '');
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (framework !== 'React') return;
    const cached = sourceCache.get(sourceKey);
    if (cached !== undefined) {
      setSource(cached);
      return;
    }
    const controller = new AbortController();
    fetch('/catalog/' + sourceKey + '.txt', { signal: controller.signal })
      .then((response) => {
        if (!response.ok || !response.headers.get('content-type')?.includes('text/plain'))
          throw new Error();
        return response.text();
      })
      .then((value) => {
        const trimmed = value.trim();
        sourceCache.set(sourceKey, trimmed);
        if (!controller.signal.aborted) setSource(trimmed);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [sourceKey, framework, retry]);
  const hasHtml =
    framework === 'Angular' || framework === 'JavaScript' || framework === 'TypeScript';
  const code = snippet(framework, example.source, source, options, locale);

  const summary = options ? JSON.stringify(options) : '';
  const simplePrompt =
    locale !== 'ko'
      ? t('simple', { name: entry.title, description: entry.description, options: summary }).trim()
      : buildSimpleAiPrompt({
          title: entry.title,
          description: entry.description,
          options,
        });
  const prompt = buildAiPrompt({
    translate:
      locale === 'ko'
        ? undefined
        : (target) =>
            t('generate', {
              framework,
              target,
              name: entry.title + ' · ' + example.title,
              options: summary,
            }).trim(),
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
            ? t('tsx')
            : framework === 'Angular'
              ? t('angular')
              : framework === 'Vue'
                ? t('vue')
                : framework === 'TypeScript'
                  ? t('ts')
                  : t('js')}
        </span>
        <CopyButton label={t('copyCode')} text={code} />
      </div>
      {failed ? (
        <Button
          onClick={() => {
            setFailed(false);
            setRetry((v) => v + 1);
          }}
        >
          {t('retry')}
        </Button>
      ) : code ? (
        <CodeEditorBlock label={t('code', { name: framework })} code={code} />
      ) : (
        <div className={styles.codeSkeleton} role="status" aria-label={t('codeLoading')} />
      )}
      {hasHtml && (
        <>
          <div className={styles.tools}>
            <span>HTML</span>
            <CopyButton label={t('html')} text={htmlSnippet(framework)} />
          </div>
          <CodeEditorBlock label={t('code', { name: 'HTML' })} code={htmlSnippet(framework)} />
        </>
      )}
      <div className={styles.promptGrid}>
        <div className={styles.simplePromptCard}>
          <span className={styles.simplePromptBadge}>{t('ask')}</span>
          <p className={styles.simplePromptText}>{simplePrompt}</p>
          <CopyButton label={t('copyText')} text={simplePrompt} />
        </div>
        <div className={styles.setup}>
          <div className={styles.tools}>
            <strong>{t('prompt')}</strong>
            <CopyButton label={t('copyPrompt')} text={prompt} />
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
  schema: OptionSchema | undefined;
  selectedOptions: ExampleOptions;
}
type SelectExample = (id: string, options?: ExampleOptions, defaults?: ExampleOptions) => void;

export function ExamplePicker({
  entry,
  example,
  select,
}: Pick<PanelProps, 'entry' | 'example'> & { select: SelectExample }) {
  const t = useTranslations('page');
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
      <Select.Label>{t('examples', { count: entry.examples.length })}</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder={t('select')} />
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
  entry,
  example,
  schema,
  selectedOptions,
  revision,
  select,
}: PanelProps & { revision: number; select: SelectExample }) {
  const t = useTranslations('page');
  const defaults = schema?.defaults;
  const options = resolveOptions(schema, selectedOptions);
  function updateOptions(patch: ExampleOptions) {
    select(example.id, resolveOptions(schema, { ...options, ...patch }), defaults);
  }
  const { Demo, Description } = getExample(example.source, useLocale());
  return (
    <ExampleBoundary message={t('failed')} key={example.source + revision}>
      {example !== entry.examples[0] && !example.description && (
        <Suspense fallback={null}>
          <p className={styles.note}>
            <Description id={entry.id} />
          </p>
        </Suspense>
      )}
      {schema && (
        <div className={styles.optionPanel}>
          <div className={styles.optionHeader}>
            <strong>{t('props')}</strong>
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
                    {t('text')} <code>{schema.bindings?.label ?? 'label'}</code>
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
          <Suspense fallback={<p role="status">{t('loadingDemo')}</p>}>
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
        </div>
      </div>
    </ExampleBoundary>
  );
}

export function CodePane({ entry, example, selectedOptions, schema }: PanelProps) {
  const t = useTranslations('page');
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
      <h2>{t('usage')}</h2>
      <SegmentGroup.Root
        aria-label={t('framework')}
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
