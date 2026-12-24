import { describe, expect, it } from 'vitest';

import { sanitizeDecimalInputValue, sanitizeIntegerInputValue } from './number-input';
import type { SanitizeDecimalInputValueOptions } from './number-input';

describe('number-input utilities', () => {
  describe('sanitizeDecimalInputValue', () => {
    it('keeps only digits and a single decimal part', () => {
      expect(sanitizeDecimalInputValue('abc12.34', { decimalPlaces: 1 })).toBe('12.3');
      expect(sanitizeDecimalInputValue('12.34.56', { decimalPlaces: 1 })).toBe('12.3');
      expect(sanitizeDecimalInputValue('12.', { decimalPlaces: 1 })).toBe('12.');
      expect(sanitizeDecimalInputValue('.5', { decimalPlaces: 1 })).toBe('.5');
    });

    it('returns an empty string for empty or decimal-point-only input', () => {
      expect(sanitizeDecimalInputValue('', { decimalPlaces: 1 })).toBe('');
      expect(sanitizeDecimalInputValue('.', { decimalPlaces: 1 })).toBe('');
    });

    it('can preserve all decimal digits when decimalPlaces is omitted', () => {
      expect(sanitizeDecimalInputValue('123.4567')).toBe('123.4567');
    });

    it('can sanitize values with a negative sign', () => {
      expect(sanitizeDecimalInputValue('-12.34', { allowNegative: true, decimalPlaces: 1 })).toBe(
        '-12.3',
      );
      expect(sanitizeDecimalInputValue('-', { allowNegative: true, decimalPlaces: 1 })).toBe('-');
    });

    it('rejects invalid values and options', () => {
      expect(() =>
        sanitizeDecimalInputValue(1 as unknown as string, { decimalPlaces: 1 }),
      ).toThrow(TypeError);
      expect(() => sanitizeDecimalInputValue('1', { decimalPlaces: 1.5 })).toThrow(TypeError);
      expect(() => sanitizeDecimalInputValue('1', { decimalPlaces: -1 })).toThrow(RangeError);
      expect(() =>
        sanitizeDecimalInputValue('1', {
          allowNegative: 'yes' as unknown as boolean,
        }),
      ).toThrow(TypeError);
      expect(() =>
        sanitizeDecimalInputValue('1', null as unknown as SanitizeDecimalInputValueOptions),
      ).toThrow(TypeError);
    });
  });

  describe('sanitizeIntegerInputValue', () => {
    it('keeps only digits by default', () => {
      expect(sanitizeIntegerInputValue('abc12.34')).toBe('1234');
      expect(sanitizeIntegerInputValue('1,000,000')).toBe('1000000');
      expect(sanitizeIntegerInputValue('')).toBe('');
    });

    it('can sanitize values with a negative sign', () => {
      expect(sanitizeIntegerInputValue('-12abc', { allowNegative: true })).toBe('-12');
      expect(sanitizeIntegerInputValue('-', { allowNegative: true })).toBe('-');
    });

    it('rejects invalid values and options', () => {
      expect(() => sanitizeIntegerInputValue(1 as unknown as string)).toThrow(TypeError);
      expect(() =>
        sanitizeIntegerInputValue('1', { allowNegative: 'yes' as unknown as boolean }),
      ).toThrow(TypeError);
    });
  });
});
