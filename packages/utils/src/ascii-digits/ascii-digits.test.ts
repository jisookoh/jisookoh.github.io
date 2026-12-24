import { describe, expect, it } from 'vitest';

import { ASCII_DIGITS_PATTERN, isAsciiDigits, sanitizeAsciiDigits } from './ascii-digits';

describe('ASCII digit utilities', () => {
  describe('ASCII_DIGITS_PATTERN', () => {
    it('matches only ASCII digit strings', () => {
      expect(ASCII_DIGITS_PATTERN.test('')).toBe(true);
      expect(ASCII_DIGITS_PATTERN.test('012345')).toBe(true);
      expect(ASCII_DIGITS_PATTERN.test('한글')).toBe(false);
      expect(ASCII_DIGITS_PATTERN.test('１２３')).toBe(false);
      expect(ASCII_DIGITS_PATTERN.test('१२३')).toBe(false);
    });
  });

  describe('isAsciiDigits', () => {
    it('checks whether the entire value contains only ASCII digits', () => {
      expect(isAsciiDigits('123456')).toBe(true);
      expect(isAsciiDigits('123a')).toBe(false);
      expect(isAsciiDigits('١٢٣')).toBe(false);
    });

    it('rejects non-string values', () => {
      expect(() => isAsciiDigits(123 as unknown as string)).toThrow(TypeError);
    });
  });

  describe('sanitizeAsciiDigits', () => {
    it('removes every non-ASCII digit while preserving order and leading zeros', () => {
      expect(sanitizeAsciiDigits('0한1a2-3１２३')).toBe('0123');
      expect(sanitizeAsciiDigits('')).toBe('');
    });

    it('rejects non-string values', () => {
      expect(() => sanitizeAsciiDigits(null as unknown as string)).toThrow(TypeError);
    });
  });
});
