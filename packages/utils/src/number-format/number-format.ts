const maximumDecimalPlaces = 20;

const groupedNumberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: maximumDecimalPlaces,
  useGrouping: true,
});

const numericStringPattern = /^[+-]?(?:\d+|\d+\.\d+|\.\d+)$/;

export interface FormatDecimalPlacesOptions {
  decimalPlaces?: number;
  trimTrailingZeros?: boolean;
}

export type CommaFormatValue = bigint | number | string;

export function roundToDecimalPlaces(value: number, decimalPlaces = 0): number {
  assertFiniteNumber(value, 'value');

  const resolvedDecimalPlaces = resolveDecimalPlaces(decimalPlaces);
  const factor = 10 ** resolvedDecimalPlaces;
  const roundedValue = Math.round((value + Number.EPSILON) * factor) / factor;

  return normalizeNegativeZero(roundedValue);
}

export function formatDecimalPlaces(
  value: number,
  options: FormatDecimalPlacesOptions = {},
): string {
  const { decimalPlaces, trimTrailingZeros } = resolveFormatDecimalPlacesOptions(options);
  const roundedValue = roundToDecimalPlaces(value, decimalPlaces);

  if (decimalPlaces === 0) {
    return String(roundedValue);
  }

  const fixedValue = roundedValue.toFixed(decimalPlaces);

  if (!trimTrailingZeros) {
    return fixedValue;
  }

  return trimTrailingDecimalZeros(fixedValue);
}

export function formatNumberWithCommas(value: CommaFormatValue): string {
  if (typeof value === 'number') {
    assertFiniteNumber(value, 'value');
    return groupedNumberFormatter.format(normalizeNegativeZero(value));
  }

  if (typeof value === 'bigint') {
    return formatNumericStringWithCommas(value.toString());
  }

  if (typeof value === 'string') {
    return formatNumericStringWithCommas(value);
  }

  throw new TypeError('value must be a finite number, bigint, or numeric string.');
}

function assertFiniteNumber(value: unknown, parameterName: string): asserts value is number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`${parameterName} must be a finite number.`);
  }
}

function resolveDecimalPlaces(decimalPlaces: unknown) {
  if (typeof decimalPlaces !== 'number' || !Number.isInteger(decimalPlaces)) {
    throw new TypeError('decimalPlaces must be an integer.');
  }

  if (decimalPlaces < 0 || decimalPlaces > maximumDecimalPlaces) {
    throw new RangeError(`decimalPlaces must be between 0 and ${maximumDecimalPlaces}.`);
  }

  return decimalPlaces;
}

function resolveFormatDecimalPlacesOptions(options: unknown) {
  if (!isRecord(options)) {
    throw new TypeError('options must be an object.');
  }

  const decimalPlaces = resolveDecimalPlaces(options.decimalPlaces ?? 0);
  const trimTrailingZeros = options.trimTrailingZeros ?? true;

  if (typeof trimTrailingZeros !== 'boolean') {
    throw new TypeError('trimTrailingZeros must be a boolean.');
  }

  return { decimalPlaces, trimTrailingZeros };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeNegativeZero(value: number) {
  if (Object.is(value, -0)) {
    return 0;
  }

  return value;
}

function trimTrailingDecimalZeros(value: string) {
  return value.replace(/(?:\.0+|(\.\d*?[1-9])0+)$/, '$1');
}

function formatNumericStringWithCommas(value: string) {
  const normalizedValue = value.trim();

  if (!numericStringPattern.test(normalizedValue)) {
    throw new TypeError('value must be a numeric string.');
  }

  const isNegative = normalizedValue.startsWith('-');
  const unsignedValue = normalizedValue.replace(/^[+-]/, '');
  const [rawIntegerPart = '', fractionalPart] = unsignedValue.split('.');
  const integerPart = normalizeIntegerPart(rawIntegerPart);
  const sign = isNegative && !isZeroValue(integerPart, fractionalPart) ? '-' : '';
  const groupedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  if (fractionalPart === undefined) {
    return `${sign}${groupedIntegerPart}`;
  }

  return `${sign}${groupedIntegerPart}.${fractionalPart}`;
}

function normalizeIntegerPart(value: string) {
  const normalizedValue = value.replace(/^0+(?=\d)/, '');

  if (normalizedValue === '') {
    return '0';
  }

  return normalizedValue;
}

function isZeroValue(integerPart: string, fractionalPart: string | undefined) {
  if (integerPart !== '0') {
    return false;
  }

  return fractionalPart === undefined || /^0+$/.test(fractionalPart);
}
