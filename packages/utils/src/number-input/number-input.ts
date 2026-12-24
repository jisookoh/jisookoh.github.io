const maximumInputDecimalPlaces = 20;

export interface SanitizeDecimalInputValueOptions {
  allowNegative?: boolean;
  decimalPlaces?: number;
}

export interface SanitizeIntegerInputValueOptions {
  allowNegative?: boolean;
}

export function sanitizeDecimalInputValue(
  value: string,
  options: SanitizeDecimalInputValueOptions = {},
): string {
  assertString(value, 'value');

  const { allowNegative, decimalPlaces } = resolveDecimalInputOptions(options);
  const sign = resolveInputSign(value, allowNegative);
  const unsignedValue = value.replace(/[^\d.]/g, '');
  const [integerPart = '', decimalPart] = unsignedValue.split('.');

  if (decimalPart === undefined || decimalPlaces === 0) {
    return formatSanitizedInputValue(integerPart, sign);
  }

  const fractionalPart =
    decimalPlaces === undefined ? decimalPart : decimalPart.slice(0, decimalPlaces);
  const nextValue = `${integerPart}.${fractionalPart}`;

  return formatSanitizedInputValue(nextValue, sign);
}

export function sanitizeIntegerInputValue(
  value: string,
  options: SanitizeIntegerInputValueOptions = {},
): string {
  assertString(value, 'value');

  const { allowNegative } = resolveIntegerInputOptions(options);
  const sign = resolveInputSign(value, allowNegative);
  const unsignedValue = value.replace(/\D/g, '');

  return formatSanitizedInputValue(unsignedValue, sign);
}

function assertString(value: unknown, parameterName: string): asserts value is string {
  if (typeof value !== 'string') {
    throw new TypeError(`${parameterName} must be a string.`);
  }
}

function resolveDecimalInputOptions(options: unknown) {
  if (!isRecord(options)) {
    throw new TypeError('options must be an object.');
  }

  const allowNegative = options.allowNegative ?? false;

  if (typeof allowNegative !== 'boolean') {
    throw new TypeError('allowNegative must be a boolean.');
  }

  if (options.decimalPlaces === undefined) {
    return { allowNegative, decimalPlaces: undefined };
  }

  if (typeof options.decimalPlaces !== 'number' || !Number.isInteger(options.decimalPlaces)) {
    throw new TypeError('decimalPlaces must be an integer.');
  }

  if (options.decimalPlaces < 0 || options.decimalPlaces > maximumInputDecimalPlaces) {
    throw new RangeError(`decimalPlaces must be between 0 and ${maximumInputDecimalPlaces}.`);
  }

  return { allowNegative, decimalPlaces: options.decimalPlaces };
}

function resolveIntegerInputOptions(options: unknown) {
  if (!isRecord(options)) {
    throw new TypeError('options must be an object.');
  }

  const allowNegative = options.allowNegative ?? false;

  if (typeof allowNegative !== 'boolean') {
    throw new TypeError('allowNegative must be a boolean.');
  }

  return { allowNegative };
}

function resolveInputSign(value: string, allowNegative: boolean) {
  if (!allowNegative) {
    return '';
  }

  return value.trimStart().startsWith('-') ? '-' : '';
}

function formatSanitizedInputValue(value: string, sign: string) {
  if (value === '' || value === '.') {
    return sign;
  }

  return `${sign}${value}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
