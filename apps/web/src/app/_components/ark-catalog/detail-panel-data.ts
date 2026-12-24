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

export interface ComparisonItem {
  otherId: Entry['id'];
  otherTitle: string;
  whenToUse: string;
  otherWhenToUse: string;
}

export interface DetailPanelData {
  entryTitle: string;
  scope: string | undefined;
  parts: readonly string[];
  propRows: readonly PropRow[];
  shortcuts: readonly KeyboardShortcut[];
  a11y: A11yInfo;
  comparisons: readonly ComparisonItem[];
}

function buildPropRows(schema?: OptionSchema): PropRow[] {
  if (!schema) return [];
  const row = (name: keyof OptionSchema['defaults'], type: string, label: string): PropRow => ({
    name,
    binding: schema.bindings?.[name] ?? (name === 'label' ? '예제 문구' : name),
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
    ...(schema.hasLabel ? [row('label', 'string', '텍스트')] : []),
    ...schema.toggles.map(({ key, label }) => row(key, 'boolean', label)),
  ];
}

export function buildDetailPanelData(entry: Entry): DetailPanelData {
  const schema = getOptionSchema(entry.examples[0].source);
  const comparisons: ComparisonItem[] = [];
  for (const item of getComparisons(entry.id)) {
    const other = dictionary.find((d) => d.id === item.compareId);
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
    propRows: buildPropRows(schema),
    shortcuts: getKeyboardShortcuts(entry.id),
    a11y: getA11yInfo(entry.id),
    comparisons,
  };
}
