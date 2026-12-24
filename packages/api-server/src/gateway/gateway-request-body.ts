import { ApiError, type RequestMode } from '@repo/api-core';

// The browser client emits this exact media type; vendor +json types must use a separate mode.
const JSON_MEDIA_TYPE = 'application/json';
const MULTIPART_MEDIA_TYPE = 'multipart/form-data';
const MAX_MULTIPART_BOUNDARY_LENGTH = 70;

/**
 * Validates the buffered request body against endpoint metadata before any
 * credential or data is forwarded upstream. Returns a transport-safe error.
 */
export function validateGatewayRequestBody(
  requestMode: RequestMode,
  headers: Headers,
  body: Uint8Array | undefined,
): ApiError | null {
  const hasBody = body !== undefined && body.byteLength > 0;

  if (requestMode === 'none') {
    return hasBody
      ? new ApiError({
          code: 'UNEXPECTED_REQUEST_BODY',
          message: '이 요청에는 데이터를 전송할 수 없습니다.',
          status: 400,
          retryable: false,
        })
      : null;
  }

  if (!hasBody) {
    return new ApiError({
      code: 'REQUEST_BODY_REQUIRED',
      message: '요청 데이터가 필요합니다.',
      status: 400,
      retryable: false,
    });
  }

  const contentType = headers.get('content-type');
  if (requestMode === 'json') {
    if (mediaType(contentType) !== JSON_MEDIA_TYPE) {
      return unsupportedMediaTypeError('JSON 요청은 application/json 형식이어야 합니다.');
    }

    try {
      JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(body));
      return null;
    } catch (error: unknown) {
      return new ApiError({
        code: 'INVALID_JSON_BODY',
        message: 'JSON 요청 데이터 형식이 올바르지 않습니다.',
        status: 400,
        retryable: false,
        cause: error,
      });
    }
  }

  // The upstream multipart parser remains responsible for full part grammar and
  // verifying that delimiters in the body agree with the declared boundary.
  if (mediaType(contentType) !== MULTIPART_MEDIA_TYPE || !hasValidMultipartBoundary(contentType)) {
    return unsupportedMediaTypeError(
      '파일 업로드 요청은 boundary가 포함된 multipart/form-data 형식이어야 합니다.',
    );
  }

  return null;
}

function mediaType(contentType: string | null): string | undefined {
  if (contentType === null) {
    return undefined;
  }

  const separator = contentType.indexOf(';');
  const value = (separator === -1 ? contentType : contentType.slice(0, separator))
    .trim()
    .toLowerCase();
  return value.length === 0 ? undefined : value;
}

function hasValidMultipartBoundary(contentType: string | null): boolean {
  if (contentType === null) {
    return false;
  }

  const match = /(?:^|;)\s*boundary=(?:"([^"\r\n]+)"|([^;\s"]+))\s*(?:;|$)/iu.exec(contentType);
  const boundary = match?.[1] ?? match?.[2];

  return (
    boundary !== undefined &&
    boundary.length > 0 &&
    boundary.length <= MAX_MULTIPART_BOUNDARY_LENGTH &&
    boundary.trim() === boundary &&
    !hasControlCharacter(boundary)
  );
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

function unsupportedMediaTypeError(message: string): ApiError {
  return new ApiError({
    code: 'UNSUPPORTED_MEDIA_TYPE',
    message,
    status: 415,
    retryable: false,
  });
}
