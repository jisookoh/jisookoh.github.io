import type { ExampleOptions } from './options';

export interface ParsedHash {
  id: string;
  exampleId: string | undefined;
  options: Partial<ExampleOptions>;
}

const STRING_KEYS = new Set<keyof ExampleOptions>([
  'size',
  'variant',
  'visual',
  'tone',
  'shape',
  'animation',
  'density',
  'orientation',
  'swipeDirection',
  'fixed',
  'placement',
  'label',
]);

const NUMBER_KEYS = new Set<keyof ExampleOptions>(['count', 'min', 'max', 'step', 'value']);

const BOOLEAN_KEYS = new Set<keyof ExampleOptions>([
  'disabled',
  'isLoading',
  'readOnly',
  'required',
  'invalid',
  'defaultChecked',
  'itemDisabled',
  'multiple',
  'collapsible',
  'mask',
  'otp',
  'blurOnComplete',
  'loop',
  'allowHalf',
  'autoFocus',
  'closeOnSelect',
  'closeOnInteractOutside',
  'defaultOpen',
  'pauseOnHover',
  'autoFill',
  'reverse',
]);

export function parseCatalogHash(rawHash: string): ParsedHash {
  const clean = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
  if (!clean) return { id: '', exampleId: undefined, options: {} };

  const [pathPart = '', queryPart = ''] = clean.split('?');
  const [id = '', exampleId] = pathPart.split('/');
  const options: Partial<ExampleOptions> = {};

  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    const mutable = options as Record<string, unknown>;
    params.forEach((value, rawKey) => {
      const key = rawKey as keyof ExampleOptions;
      if (BOOLEAN_KEYS.has(key)) {
        if (value === 'true') mutable[key] = true;
        if (value === 'false') mutable[key] = false;
      } else if (NUMBER_KEYS.has(key)) {
        const parsed = Number(value);
        if (Number.isFinite(parsed)) mutable[key] = parsed;
      } else if (STRING_KEYS.has(key)) {
        mutable[key] = value;
      }
    });
  }

  return { id, exampleId: exampleId || undefined, options };
}

export function buildCatalogHash(
  id: string,
  exampleId: string | undefined,
  options?: ExampleOptions,
  defaults?: ExampleOptions,
): string {
  const base = exampleId ? `${id}/${exampleId}` : id;
  const query = serializeOptions(options, defaults);
  return query ? `#${base}?${query}` : `#${base}`;
}

function serializeOptions(options: ExampleOptions = {}, defaults?: ExampleOptions) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(options)) {
    if (value === undefined) continue;
    const defaultValue = defaults?.[key as keyof ExampleOptions];
    if (defaultValue !== undefined && value === defaultValue) continue;
    params.set(key, String(value));
  }

  return params.toString();
}

export function buildDetailHash(
  exampleId: string | undefined,
  options?: ExampleOptions,
  defaults?: ExampleOptions,
  defaultExampleId = 'basic',
): string {
  const query = serializeOptions(options, defaults);
  const includeExample = exampleId && exampleId !== defaultExampleId;

  if (includeExample && query) return `#${exampleId}?${query}`;
  if (includeExample) return `#${exampleId}`;
  if (query) return `#${query}`;
  return '';
}

export function parseDetailHash(
  rawHash: string,
  currentId?: string,
): { exampleId: string | undefined; options: Partial<ExampleOptions> } {
  const clean = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
  if (!clean) return { exampleId: undefined, options: {} };

  // Legacy format: #componentId/exampleId?query
  if (clean.includes('/')) {
    const parsed = parseCatalogHash(rawHash);
    return { exampleId: parsed.exampleId, options: parsed.options };
  }

  // Options-only format: #allowHalf=true&size=lg
  if (!clean.includes('?') && clean.includes('=')) {
    const parsed = parseCatalogHash(`#?${clean}`);
    return { exampleId: undefined, options: parsed.options };
  }

  // Concise format: #exampleId?query or #exampleId
  const [pathPart = '', queryPart = ''] = clean.split('?');
  const exampleId = pathPart && pathPart !== currentId ? pathPart : undefined;
  const parsed = queryPart ? parseCatalogHash(`#?${queryPart}`) : { options: {} };
  return { exampleId, options: parsed.options };
}
