export type SearchParamValue = string | readonly string[] | undefined;

export function readFirstSearchParam(value: SearchParamValue): string | undefined {
  if (typeof value === 'string' || value === undefined) {
    return value;
  }
  return value[0];
}

export function readOptionalSearchParam(value: SearchParamValue): string | undefined {
  const normalized = readFirstSearchParam(value)?.trim();
  return normalized ? normalized : undefined;
}

export function readPositiveIntegerSearchParam(
  value: SearchParamValue,
  fallback: number,
  maximum?: number,
): number {
  const normalized = readFirstSearchParam(value);

  if (normalized === undefined || !/^\d+$/.test(normalized)) {
    return fallback;
  }

  const parsed = Number(normalized);
  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    return fallback;
  }

  return maximum === undefined ? parsed : Math.min(parsed, maximum);
}
