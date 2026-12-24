const routeParameterPattern = /^:[A-Za-z][A-Za-z0-9_]*$/;
const maximumDecodePasses = 5;

/** A safe API path is an origin-relative pathname with an optional query string. */
export function isSafeApiPath(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0 || value !== value.trim()) {
    return false;
  }

  if (hasControlCharacter(value) || value.includes('\\') || value.includes('#')) {
    return false;
  }

  const queryIndex = value.indexOf('?');
  const pathname = queryIndex === -1 ? value : value.slice(0, queryIndex);

  return isSafePathname(pathname);
}

export function assertSafeApiPath(value: unknown): asserts value is string {
  if (!isSafeApiPath(value)) {
    throw new TypeError('API path must be a safe origin-relative path.');
  }
}

/** Return destinations may include query and fragment data but never another origin. */
export function isSafeReturnTo(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0 || value !== value.trim()) {
    return false;
  }

  if (hasControlCharacter(value) || value.includes('\\')) {
    return false;
  }

  const pathnameEnd = findFirstIndex(value, ['?', '#']);
  const pathname = pathnameEnd === -1 ? value : value.slice(0, pathnameEnd);

  return isSafePathname(pathname);
}

export function assertSafeReturnTo(value: unknown): asserts value is string {
  if (!isSafeReturnTo(value)) {
    throw new TypeError('returnTo must be a safe origin-relative path.');
  }
}

/**
 * Templates use literal segments, `:parameter` for one segment, and a final `*`
 * for a non-empty remainder. Query strings are intentionally not part of policy.
 */
export function isSafeRouteTemplate(value: unknown): value is string {
  if (typeof value !== 'string' || value.includes('?') || value.includes('#')) {
    return false;
  }

  const validationPath = value
    .split('/')
    .map((segment) => (segment === '*' || routeParameterPattern.test(segment) ? 'value' : segment))
    .join('/');

  if (!isSafePathname(validationPath)) {
    return false;
  }

  const segments = value.split('/').slice(1);

  return segments.every((segment, index) => {
    if (segment === '*') {
      return index === segments.length - 1;
    }

    return (
      !segment.includes('*') && (!segment.startsWith(':') || routeParameterPattern.test(segment))
    );
  });
}

export function matchesRouteTemplate(template: string, apiPath: string): boolean {
  if (!isSafeRouteTemplate(template) || !isSafeApiPath(apiPath)) {
    return false;
  }

  const templateSegments = toDecodedSegments(template);
  const pathSegments = toDecodedSegments(getApiPathname(apiPath));

  for (let index = 0; index < templateSegments.length; index += 1) {
    const templateSegment = templateSegments[index];
    const pathSegment = pathSegments[index];

    if (templateSegment === '*') {
      return pathSegments.slice(index).some((segment) => segment.length > 0);
    }

    if (pathSegment === undefined) {
      return false;
    }

    if (templateSegment?.startsWith(':')) {
      if (pathSegment.length > 0) {
        continue;
      }

      return false;
    }

    if (templateSegment !== pathSegment) {
      return false;
    }
  }

  return pathSegments.length === templateSegments.length;
}

export function getApiPathname(apiPath: string): string {
  assertSafeApiPath(apiPath);

  const queryIndex = apiPath.indexOf('?');
  return queryIndex === -1 ? apiPath : apiPath.slice(0, queryIndex);
}

function isSafePathname(pathname: string): boolean {
  if (!pathname.startsWith('/') || pathname.startsWith('//') || pathname.includes('\\')) {
    return false;
  }

  let decoded = pathname;

  for (let pass = 0; pass < maximumDecodePasses; pass += 1) {
    if (/%(?:2f|5c)/i.test(decoded)) {
      return false;
    }

    const nextDecoded = safeDecodeURIComponent(decoded);

    if (nextDecoded === undefined) {
      return false;
    }

    decoded = nextDecoded;

    if (
      decoded.startsWith('//') ||
      decoded.includes('//') ||
      decoded.includes('\\') ||
      hasControlCharacter(decoded) ||
      hasTraversalSegment(decoded)
    ) {
      return false;
    }

    if (!decoded.includes('%')) {
      break;
    }
  }

  return !decoded.includes('%');
}

function toDecodedSegments(pathname: string): readonly string[] {
  if (pathname === '/') {
    return [];
  }

  return pathname.slice(1).split('/').map(decodeURIComponent);
}

function hasTraversalSegment(pathname: string): boolean {
  return pathname.split('/').some((segment) => segment === '.' || segment === '..');
}

function hasControlCharacter(value: string): boolean {
  for (const character of value) {
    const codePoint = character.codePointAt(0);

    if (codePoint !== undefined && (codePoint <= 31 || codePoint === 127)) {
      return true;
    }
  }

  return false;
}

function safeDecodeURIComponent(value: string): string | undefined {
  try {
    return decodeURIComponent(value);
  } catch {
    return undefined;
  }
}

function findFirstIndex(value: string, needles: readonly string[]): number {
  const indexes = needles.map((needle) => value.indexOf(needle)).filter((index) => index >= 0);

  return indexes.length === 0 ? -1 : Math.min(...indexes);
}
