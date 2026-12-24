export const ASCII_DIGITS_PATTERN = /^[0-9]*$/;

export function isAsciiDigits(value: string): boolean {
  assertString(value, 'value');

  return ASCII_DIGITS_PATTERN.test(value);
}

export function sanitizeAsciiDigits(value: string): string {
  assertString(value, 'value');

  return value.replace(/[^0-9]/g, '');
}

function assertString(value: unknown, parameterName: string): asserts value is string {
  if (typeof value !== 'string') {
    throw new TypeError(`${parameterName} must be a string.`);
  }
}
