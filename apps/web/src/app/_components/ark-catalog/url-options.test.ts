import { describe, expect, it } from 'vitest';
import {
  getA11yInfo,
  getComparisons,
  getCompoundParts,
  getKeyboardShortcuts,
} from './component-meta';
import { dictionary, matches } from './dictionary';
import {
  buildCatalogHash,
  buildDetailHash,
  parseCatalogHash,
  parseDetailHash,
} from './url-options';

describe('catalog URL options', () => {
  it('serializes only non-default options and parses them back with proper types', () => {
    const defaults = { size: 'md' as const, count: 4, mask: false, label: '인증번호' };
    const current = { size: 'lg' as const, count: 6, mask: true, label: '인증번호' };
    const hash = buildCatalogHash('pin-input', 'basic', current, defaults);
    expect(hash).toBe('#pin-input/basic?size=lg&count=6&mask=true');

    const parsed = parseCatalogHash(hash);
    expect(parsed.id).toBe('pin-input');
    expect(parsed.exampleId).toBe('basic');
    expect(parsed.options).toEqual({ size: 'lg', count: 6, mask: true });
  });

  it('handles hashes without query params or example id', () => {
    expect(parseCatalogHash('#dialog')).toEqual({
      id: 'dialog',
      exampleId: undefined,
      options: {},
    });
    expect(parseCatalogHash('')).toEqual({ id: '', exampleId: undefined, options: {} });
  });

  it('builds and parses concise detail hashes without duplicating component id', () => {
    const defaults = { allowHalf: false, size: 'md' as const };
    expect(buildDetailHash('basic', { allowHalf: true, size: 'md' }, defaults, 'basic')).toBe(
      '#allowHalf=true',
    );
    expect(buildDetailHash('basic', defaults, defaults, 'basic')).toBe('');
    expect(buildDetailHash('half-star', { size: 'lg' }, defaults, 'basic')).toBe(
      '#half-star?size=lg',
    );
    expect(parseDetailHash('#allowHalf=true', 'rating-group')).toEqual({
      exampleId: undefined,
      options: { allowHalf: true },
    });
    expect(parseDetailHash('#half-star?size=lg', 'rating-group')).toEqual({
      exampleId: 'half-star',
      options: { size: 'lg' },
    });
    expect(parseDetailHash('#rating-group/basic?allowHalf=true', 'rating-group')).toEqual({
      exampleId: 'basic',
      options: { allowHalf: true },
    });
  });
});

describe('component metadata', () => {
  it('provides keyboard, a11y, compound parts, and bidirectional comparisons', () => {
    expect(getKeyboardShortcuts('dialog').length).toBeGreaterThan(0);
    expect(getA11yInfo('dialog').role).toBe('dialog');
    expect(getCompoundParts('pin-input')).toContain('PinInput.Root');

    const dialogComparisons = getComparisons('dialog').map((c) => c.compareId);
    expect(dialogComparisons).toContain('drawer');
    expect(dialogComparisons).toContain('popover');

    const drawerComparisons = getComparisons('drawer').map((c) => c.compareId);
    expect(drawerComparisons).toContain('dialog');
  });

  it('matches components by appearance keywords and descriptions', () => {
    expect(dictionary.filter((item) => matches(item, '말풍선')).map((i) => i.id)).toContain(
      'tooltip',
    );
    expect(dictionary.filter((item) => matches(item, '전자 서명')).map((i) => i.id)).toEqual([
      'signature-pad',
    ]);
    expect(dictionary.filter((item) => matches(item, 'OTP')).map((i) => i.id)).toEqual([
      'pin-input',
    ]);
  });
});
