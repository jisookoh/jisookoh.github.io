import { describe, expect, it } from 'vitest';

import { formatDecimalPlaces, formatNumberWithCommas, roundToDecimalPlaces } from './number-format';
import type { FormatDecimalPlacesOptions } from './number-format';

describe('number-format utilities', () => {
  describe('roundToDecimalPlaces', () => {
    it('rounds a finite number to the requested decimal place', () => {
      expect(roundToDecimalPlaces(31.26, 1)).toBe(31.3);
      expect(roundToDecimalPlaces(31.24, 1)).toBe(31.2);
      expect(roundToDecimalPlaces(100.55)).toBe(101);
    });

    it('normalizes negative zero', () => {
      expect(Object.is(roundToDecimalPlaces(-0.01), -0)).toBe(false);
      expect(roundToDecimalPlaces(-0.01)).toBe(0);
    });

    it('rejects invalid values and decimal places', () => {
      expect(() => roundToDecimalPlaces(Number.NaN, 1)).toThrow(TypeError);
      expect(() => roundToDecimalPlaces(Number.POSITIVE_INFINITY, 1)).toThrow(TypeError);
      expect(() => roundToDecimalPlaces(1, 1.5)).toThrow(TypeError);
      expect(() => roundToDecimalPlaces(1, -1)).toThrow(RangeError);
      expect(() => roundToDecimalPlaces(1, 21)).toThrow(RangeError);
    });
  });

  describe('formatDecimalPlaces', () => {
    it('formats rounded decimals and trims trailing zeros by default', () => {
      expect(formatDecimalPlaces(3, { decimalPlaces: 1 })).toBe('3');
      expect(formatDecimalPlaces(3.14, { decimalPlaces: 1 })).toBe('3.1');
      expect(formatDecimalPlaces(3.16, { decimalPlaces: 1 })).toBe('3.2');
    });

    it('can preserve trailing zeros', () => {
      expect(formatDecimalPlaces(3, { decimalPlaces: 2, trimTrailingZeros: false })).toBe('3.00');
      expect(formatDecimalPlaces(3.1, { decimalPlaces: 2, trimTrailingZeros: false })).toBe(
        '3.10',
      );
    });

    it('rejects invalid values and options', () => {
      expect(() => formatDecimalPlaces(Number.NaN, { decimalPlaces: 1 })).toThrow(TypeError);
      expect(() => formatDecimalPlaces(3, { decimalPlaces: 1.5 })).toThrow(TypeError);
      expect(() =>
        formatDecimalPlaces(3, {
          trimTrailingZeros: 'yes' as unknown as boolean,
        }),
      ).toThrow(TypeError);
      expect(() =>
        formatDecimalPlaces(3, null as unknown as FormatDecimalPlacesOptions),
      ).toThrow(TypeError);
    });
  });

  describe('formatNumberWithCommas', () => {
    it('formats numbers and bigint values with grouped thousands', () => {
      expect(formatNumberWithCommas(100000000)).toBe('100,000,000');
      expect(formatNumberWithCommas(-1234567.89)).toBe('-1,234,567.89');
      expect(formatNumberWithCommas(100000000n)).toBe('100,000,000');
    });

    it('formats numeric strings without losing fractional precision', () => {
      expect(formatNumberWithCommas('000100000000.0500')).toBe('100,000,000.0500');
      expect(formatNumberWithCommas('.5')).toBe('0.5');
      expect(formatNumberWithCommas('-0.000')).toBe('0.000');
    });

    it('rejects non-numeric input', () => {
      expect(() => formatNumberWithCommas('')).toThrow(TypeError);
      expect(() => formatNumberWithCommas('100,000')).toThrow(TypeError);
      expect(() => formatNumberWithCommas(Number.NaN)).toThrow(TypeError);
      expect(() => formatNumberWithCommas(Number.NEGATIVE_INFINITY)).toThrow(TypeError);
    });
  });
});
