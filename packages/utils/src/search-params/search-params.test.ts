import { describe, expect, it } from 'vitest';

import {
  readFirstSearchParam,
  readOptionalSearchParam,
  readPositiveIntegerSearchParam,
} from './search-params';

describe('search parameter readers', () => {
  it('uses the first value from repeated parameters', () => {
    expect(readFirstSearchParam(['first', 'second'])).toBe('first');
  });

  it('trims optional text and drops empty values', () => {
    expect(readOptionalSearchParam(' value ')).toBe('value');
    expect(readOptionalSearchParam('   ')).toBeUndefined();
  });

  it('accepts only complete positive integers and applies the maximum', () => {
    expect(readPositiveIntegerSearchParam('20', 10, 100)).toBe(20);
    expect(readPositiveIntegerSearchParam('200', 10, 100)).toBe(100);
    expect(readPositiveIntegerSearchParam('20px', 10)).toBe(10);
    expect(readPositiveIntegerSearchParam('0', 10)).toBe(10);
  });
});
