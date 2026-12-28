import type { DetailLabels } from '@/i18n/messages';
import exampleParts from './example-parts.json';

type GuideKey = keyof DetailLabels['guideText'];

export interface KeyboardShortcut {
  keys: string;
  action: GuideKey;
}

export interface A11yInfo {
  role: string;
  aria: readonly string[];
  note: GuideKey;
}

export interface ComparisonItem {
  compareId: string;
  whenToUse: GuideKey;
  otherWhenToUse: GuideKey;
}

const KEYBOARD_BY_ID: Record<string, readonly KeyboardShortcut[]> = {
  button: [
    { keys: 'Enter / Space', action: 'activate' },
    { keys: 'Tab', action: 'nextFocus' },
  ],
  checkbox: [
    { keys: 'Space', action: 'check' },
    { keys: 'Tab', action: 'nextInput' },
  ],
  switch: [
    { keys: 'Space', action: 'switch' },
    { keys: 'Tab', action: 'nextInput' },
  ],
  'radio-group': [
    { keys: 'Arrow ↑↓ / ←→', action: 'radio' },
    { keys: 'Space', action: 'selectFocus' },
  ],
  accordion: [
    { keys: 'Enter / Space', action: 'expand' },
    { keys: 'Arrow ↓ / ↑', action: 'header' },
    { keys: 'Home / End', action: 'edgeHeader' },
  ],
  tabs: [
    { keys: 'Arrow ←→ / ↑↓', action: 'tab' },
    { keys: 'Home / End', action: 'edgeTab' },
    { keys: 'Tab', action: 'panel' },
  ],
  dialog: [
    { keys: 'Escape', action: 'closeDialog' },
    { keys: 'Tab / Shift+Tab', action: 'focusDialog' },
  ],
  drawer: [
    { keys: 'Escape', action: 'closeDrawer' },
    { keys: 'Tab / Shift+Tab', action: 'focusDrawer' },
  ],
  popover: [
    { keys: 'Escape', action: 'closePopover' },
    { keys: 'Enter / Space', action: 'togglePopover' },
  ],
  select: [
    { keys: 'Enter / Space / ↓', action: 'openList' },
    { keys: 'Arrow ↑ / ↓', action: 'highlight' },
    { keys: 'Escape', action: 'cancel' },
  ],
  combobox: [
    { keys: 'Arrow ↑ / ↓', action: 'browse' },
    { keys: 'Enter', action: 'choose' },
    { keys: 'Escape', action: 'closeList' },
  ],
  menu: [
    { keys: 'Enter / Space / ↓', action: 'openMenu' },
    { keys: 'Arrow ↑ / ↓', action: 'moveMenu' },
    { keys: 'Escape', action: 'closeMenu' },
  ],
  'pin-input': [
    { keys: 'digits', action: 'advance' },
    { keys: 'Backspace', action: 'delete' },
    { keys: 'Ctrl/Cmd + V', action: 'paste' },
  ],
  slider: [
    { keys: 'Arrow ←→ / ↑↓', action: 'step' },
    { keys: 'Home / End', action: 'edge' },
  ],
  'number-input': [
    { keys: 'Arrow ↑ / ↓', action: 'number' },
    { keys: 'Home / End', action: 'limit' },
  ],
  'rating-group': [
    { keys: 'Arrow ←→', action: 'rating' },
    { keys: 'Home / End', action: 'edgeRating' },
  ],
  'segment-group': [
    { keys: 'Arrow ←→ / ↑↓', action: 'option' },
    { keys: 'Space', action: 'current' },
  ],
  pagination: [
    { keys: 'Tab', action: 'pageButtons' },
    { keys: 'Enter / Space', action: 'page' },
  ],
  steps: [
    { keys: 'Tab', action: 'steps' },
    { keys: 'Enter / Space', action: 'stepChange' },
  ],
  'tree-view': [
    { keys: 'Arrow ↑ / ↓', action: 'node' },
    { keys: 'Arrow → / ←', action: 'folder' },
    { keys: 'Enter / Space', action: 'toggleNode' },
  ],
  'date-picker': [
    { keys: 'Arrow ↑↓←→', action: 'calendar' },
    { keys: 'Enter', action: 'selectDate' },
    { keys: 'Escape', action: 'closeCalendar' },
  ],
  listbox: [
    { keys: 'Arrow ↑ / ↓', action: 'list' },
    { keys: 'Enter / Space', action: 'toggle' },
  ],
};

const DEFAULT_KEYBOARD: readonly KeyboardShortcut[] = [
  { keys: 'Tab / Shift+Tab', action: 'focus' },
  { keys: 'Enter / Space', action: 'primary' },
  { keys: 'Escape', action: 'escape' },
];

export function getKeyboardShortcuts(id: string): readonly KeyboardShortcut[] {
  return KEYBOARD_BY_ID[id] ?? DEFAULT_KEYBOARD;
}

const A11Y_BY_ID: Record<string, A11yInfo> = {
  button: {
    role: 'button',
    aria: ['aria-disabled', 'busy'],
    note: 'buttonNote',
  },
  checkbox: {
    role: 'checkbox',
    aria: ['aria-checked', 'aria-invalid', 'aria-required'],
    note: 'checkboxNote',
  },
  switch: {
    role: 'switch',
    aria: ['aria-checked', 'aria-readonly', 'aria-disabled'],
    note: 'switchNote',
  },
  'radio-group': {
    role: 'radiogroup / radio',
    aria: ['aria-labelledby', 'aria-checked', 'aria-orientation'],
    note: 'radioNote',
  },
  dialog: {
    role: 'dialog',
    aria: ['aria-modal="true"', 'aria-labelledby', 'aria-describedby'],
    note: 'dialogNote',
  },
  drawer: {
    role: 'dialog',
    aria: ['aria-modal="true"', 'aria-labelledby'],
    note: 'drawerNote',
  },
  tabs: {
    role: 'tablist / tab / tabpanel',
    aria: ['aria-selected', 'aria-controls', 'aria-orientation'],
    note: 'tabsNote',
  },
  accordion: {
    role: 'region / button',
    aria: ['aria-expanded', 'aria-controls'],
    note: 'accordionNote',
  },
  'pin-input': {
    role: 'group / textbox',
    aria: ['aria-label', 'aria-invalid', 'autocomplete="one-time-code"'],
    note: 'pinNote',
  },
  select: {
    role: 'combobox / listbox / option',
    aria: ['aria-expanded', 'aria-activedescendant', 'aria-selected'],
    note: 'selectNote',
  },
  combobox: {
    role: 'combobox / listbox',
    aria: ['aria-expanded', 'aria-autocomplete', 'aria-activedescendant'],
    note: 'comboNote',
  },
  slider: {
    role: 'slider',
    aria: ['aria-valuemin', 'aria-valuemax', 'aria-valuenow', 'aria-orientation'],
    note: 'sliderNote',
  },
  'progress-linear': {
    role: 'progressbar',
    aria: ['aria-valuemin', 'aria-valuemax', 'aria-valuenow'],
    note: 'progressNote',
  },
  'progress-circular': {
    role: 'progressbar',
    aria: ['aria-valuemin', 'aria-valuemax', 'aria-valuenow'],
    note: 'circleNote',
  },
  tooltip: {
    role: 'tooltip',
    aria: ['aria-describedby'],
    note: 'tooltipNote',
  },
  toast: {
    role: 'status / alert',
    aria: ['aria-live="polite"'],
    note: 'toastNote',
  },
};

export function getA11yInfo(id: string): A11yInfo {
  return (
    A11Y_BY_ID[id] ?? {
      role: 'Ark UI headless semantic',
      aria: ['aria-label', 'aria-disabled', 'aria-invalid'],
      note: 'defaultNote',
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
  aWhen: GuideKey;
  bWhen: GuideKey;
}[] = [
  {
    a: 'dialog',
    b: 'drawer',
    aWhen: 'decision',
    bWhen: 'side',
  },
  {
    a: 'dialog',
    b: 'popover',
    aWhen: 'modal',
    bWhen: 'context',
  },
  {
    a: 'tabs',
    b: 'segment-group',
    aWhen: 'panels',
    bWhen: 'filters',
  },
  {
    a: 'select',
    b: 'combobox',
    aWhen: 'few',
    bWhen: 'many',
  },
  {
    a: 'select',
    b: 'listbox',
    aWhen: 'compact',
    bWhen: 'visible',
  },
  {
    a: 'checkbox',
    b: 'switch',
    aWhen: 'submit',
    bWhen: 'immediate',
  },
  {
    a: 'checkbox',
    b: 'radio-group',
    aWhen: 'multiple',
    bWhen: 'single',
  },
  {
    a: 'toast',
    b: 'callout',
    aWhen: 'temporary',
    bWhen: 'persistent',
  },
  {
    a: 'tooltip',
    b: 'popover',
    aWhen: 'hint',
    bWhen: 'interactive',
  },
  {
    a: 'progress-linear',
    b: 'progress-circular',
    aWhen: 'bar',
    bWhen: 'circle',
  },
  {
    a: 'progress-linear',
    b: 'skeleton',
    aWhen: 'percent',
    bWhen: 'skeleton',
  },
  {
    a: 'accordion',
    b: 'collapsible',
    aWhen: 'sections',
    bWhen: 'region',
  },
  {
    a: 'date-input',
    b: 'date-picker',
    aWhen: 'typing',
    bWhen: 'dates',
  },
  {
    a: 'pin-input',
    b: 'password-input',
    aWhen: 'code',
    bWhen: 'password',
  },
  {
    a: 'number-input',
    b: 'slider',
    aWhen: 'exact',
    bWhen: 'approximate',
  },
  {
    a: 'pagination',
    b: 'steps',
    aWhen: 'pages',
    bWhen: 'sequence',
  },
  {
    a: 'chips',
    b: 'tags-input',
    aWhen: 'badge',
    bWhen: 'tags',
  },
  {
    a: 'tree-view',
    b: 'json-tree-view',
    aWhen: 'tree',
    bWhen: 'json',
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
