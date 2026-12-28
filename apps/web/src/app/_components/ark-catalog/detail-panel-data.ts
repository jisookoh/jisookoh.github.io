import type { DetailLabels } from '@/i18n/messages';
import type { ComparisonItem as Comparison } from './component-meta';
import {
  getA11yInfo,
  getComparisons,
  getCompoundParts,
  getKeyboardShortcuts,
  type A11yInfo,
  type KeyboardShortcut,
} from './component-meta';
import { dictionary, type Entry } from './dictionary';
import { getOptionSchema, type OptionSchema } from './options';

export interface PropRow {
  name: string;
  binding: string;
  type: string;
  defaultValue: string;
  label: string;
}

export interface ComparisonItem extends Omit<Comparison, 'compareId'> {
  otherId: Entry['id'];
  otherTitle: string;
}

export interface DetailPanelData {
  entryTitle: string;
  scope: string | undefined;
  schema: OptionSchema | undefined;
  parts: readonly string[];
  propRows: readonly PropRow[];
  shortcuts: readonly KeyboardShortcut[];
  a11y: A11yInfo;
  comparisons: readonly ComparisonItem[];
}

function buildPropRows(schema?: OptionSchema, labels?: DetailLabels): PropRow[] {
  if (!schema) return [];
  const row = (name: keyof OptionSchema['defaults'], type: string, label: string): PropRow => ({
    name,
    binding:
      schema.bindings?.[name] ?? (name === 'label' ? (labels?.fields.label ?? '예제 문구') : name),
    type,
    defaultValue: JSON.stringify(schema.defaults[name]),
    label: label.split(' · ')[0] ?? label,
  });
  return [
    ...schema.selects.map(({ key, items, label }) =>
      row(key, items.map((item) => `'${item.value}'`).join(' | '), label),
    ),
    ...(schema.numbers ?? []).map(({ key, min, max, label }) =>
      row(key, 'number', `${label} (${min}–${max})`),
    ),
    ...(schema.hasLabel ? [row('label', 'string', labels?.fields.label ?? '텍스트')] : []),
    ...schema.toggles.map(({ key, label }) => row(key, 'boolean', label)),
  ];
}

function getPreviewSchema(entry: Entry, labels?: DetailLabels): OptionSchema | undefined {
  const schema = getOptionSchema(entry.examples[0].source);
  if (!schema || !labels) return schema;
  const sample: Record<string, string> = labels.sample;
  const label = sample[entry.id];
  return {
    ...schema,
    defaults: label ? { ...schema.defaults, label } : schema.defaults,
    selects: schema.selects.map((option) => ({
      ...option,
      label: labels.fields[option.key] + ' · ' + option.key,
      items: option.items.map(({ value }) => ({ value, label: value })),
    })),
    ...(schema.numbers && {
      numbers: schema.numbers.map((option) => ({ ...option, label: labels.fields[option.key] })),
    }),
    toggles: schema.toggles.map((option) => ({
      ...option,
      label: labels.fields[option.key] + ' (' + option.key + ')',
    })),
  };
}

export function buildDetailPanelData(
  entry: Entry,
  entries: readonly Entry[] = dictionary,
  labels?: DetailLabels,
): DetailPanelData {
  const schema = getPreviewSchema(entry, labels);
  const comparisons: ComparisonItem[] = [];
  for (const item of getComparisons(entry.id)) {
    const other = entries.find((d) => d.id === item.compareId);
    if (!other) continue;
    comparisons.push({
      otherId: other.id,
      otherTitle: other.title,
      whenToUse: item.whenToUse,
      otherWhenToUse: item.otherWhenToUse,
    });
  }

  return {
    entryTitle: entry.title,
    parts: getCompoundParts(entry.id),
    scope: schema?.scope,
    schema,
    propRows: buildPropRows(schema, labels),
    shortcuts: getKeyboardShortcuts(entry.id),
    a11y: getA11yInfo(entry.id),
    comparisons,
  };
}
