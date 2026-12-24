import { describe, expect, it } from 'vitest';
import { dictionary } from './dictionary';
import { buildDetailPanelData } from './detail-panel-data';
import { defaultOptions, getOptionSchema, resolveOptions } from './options';
import { buildAiPrompt, buildSimpleAiPrompt, snippet } from './snippets';

describe('example options', () => {
  it('updates React props directly without wrapping in an ExampleOptions signature', () => {
    const options = {
      ...defaultOptions('button/basic'),
      size: 'lg' as const,
      visual: 'primary' as const,
      disabled: true,
      label: '확인',
    };
    const react = [
      "import { Button } from '@repo/ui/button';",
      "import type { ExampleOptions } from '../../options';",
      'export function Basic({ size = "md", visual = "solid", disabled = false, label = "저장하기" }: ExampleOptions = {}) {',
      '  return (',
      '    <Button',
      '      size={size}',
      '      visual={visual}',
      '      disabled={disabled}',
      '    >',
      '      {label}',
      '    </Button>',
      '  );',
      '}',
    ].join('\n');
    const copy = snippet('React', 'button/basic', react, options);
    expect(copy).not.toContain('ExampleOptions');
    expect(copy).toContain('size="lg"');
    expect(copy).toContain('visual="primary"');
    expect(copy).toContain('disabled');
    expect(copy).toContain('확인');

    const typescript = snippet('TypeScript', 'checkbox/basic', '', {
      ...defaultOptions('checkbox/basic'),
      size: 'lg' as const,
      readOnly: true,
    });
    expect(typescript).toContain('"readOnly":true');
    expect(typescript).toContain('"size":"lg"');
  });

  it('builds a single-sentence Korean AI prompt reflecting selected options', () => {
    const prompt = buildAiPrompt({
      componentId: 'pin-input',
      title: '핀번호 입력',
      english: 'Pin Input',
      exampleTitle: '기본',
      framework: 'React',
      options: { size: 'lg', variant: 'subtle', count: 6, mask: true, disabled: false },
    });
    expect(prompt).not.toContain('\n');
    expect(prompt).toContain('@repo/ui/pin-input');
    expect(prompt).toContain('핀번호 입력(Pin Input)');
    expect(prompt).toContain('size="lg"');
    expect(prompt).toContain('count=6');
    expect(prompt).toContain('mask');
    expect(prompt).not.toContain('disabled');
  });

  it('builds a simple universal Korean prompt with concrete numbers and colors', () => {
    const simple = buildSimpleAiPrompt({
      title: '핀번호 입력',
      description: '인증번호나 보안 코드를 한 자리씩 입력받습니다.',
      options: { size: 'lg', variant: 'subtle', count: 6, mask: true },
    });
    expect(simple).toContain('핀번호 입력 UI');
    expect(simple).toContain('높이 48px');
    expect(simple).toContain('#F3F3F6');
    expect(simple).toContain('6칸(개) 구성으로');
    expect(simple).toContain('• 기호로 가려서');
    expect(simple).not.toContain('@repo/ui');
  });
});

describe('catalog contracts', () => {
  it('documents all preview controls and their example defaults', () => {
    for (const entry of dictionary) {
      const schema = getOptionSchema(entry.examples[0].source);
      if (!schema) throw new Error('Missing schema for ' + entry.id);
      const { parts, propRows, scope } = buildDetailPanelData(entry);
      expect(parts, entry.id).toContain(scope);
      expect(
        Object.fromEntries(propRows.map((row) => [row.name, JSON.parse(row.defaultValue)])),
        entry.id,
      ).toEqual(schema.defaults);
      for (const select of schema.selects) {
        expect(
          select.items.map((item) => item.value),
          entry.id,
        ).toContain(schema.defaults[select.key]);
      }
    }
  });

  it('filters unsupported URL options and bounds numeric inputs', () => {
    const pin = getOptionSchema('pin-input/basic');
    expect(resolveOptions(pin, { count: 1e8, variant: 'line', multiple: true })).toEqual({
      ...pin?.defaults,
      count: 8,
    });
    expect(resolveOptions(undefined, { count: 1e8 })).toEqual({});
    expect(resolveOptions(getOptionSchema('slider/basic'), { min: 50, max: 50 })).toMatchObject({
      min: 49,
      max: 50,
    });
  });

  it('keeps derived props and special characters intact in React code', () => {
    const source = `export function Basic({ label = 'x', multiple = false }: ExampleOptions = {}) {
      return <Listbox.Root aria-label={label} selectionMode={multiple ? 'multiple' : 'single'} />;
    }`;
    const label = 'a" <b> {$&}';
    const copy = snippet('React', 'listbox/basic', source, { label, multiple: true });
    expect(copy).toContain('aria-label={' + JSON.stringify(label) + '}');
    expect(copy).toContain('const multiple = true');
    expect(copy).toContain('selectionMode={multiple ?');
  });
});
