export class RequestBodyTooLargeError extends Error {
  constructor() {
    super('요청 데이터의 크기가 허용 범위를 초과했습니다.');
    this.name = 'RequestBodyTooLargeError';
  }
}

export async function readRequestBody(
  request: Pick<Request, 'body' | 'headers'>,
  maxBodyBytes: number,
): Promise<Uint8Array | undefined> {
  if (!Number.isSafeInteger(maxBodyBytes) || maxBodyBytes <= 0) {
    throw new Error('maxBodyBytes는 양의 정수여야 합니다.');
  }

  const contentLength = request.headers.get('content-length');
  if (contentLength) {
    const expectedBytes = Number(contentLength);
    if (!Number.isSafeInteger(expectedBytes) || expectedBytes < 0) {
      throw new RequestBodyTooLargeError();
    }
    if (expectedBytes > maxBodyBytes) {
      throw new RequestBodyTooLargeError();
    }
  }

  if (!request.body) {
    return undefined;
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  const reader = request.body.getReader();

  try {
    while (true) {
      const result = await reader.read();
      if (result.done) {
        break;
      }

      totalBytes += result.value.byteLength;
      if (totalBytes > maxBodyBytes) {
        await reader.cancel();
        throw new RequestBodyTooLargeError();
      }
      chunks.push(result.value);
    }
  } finally {
    reader.releaseLock();
  }

  if (totalBytes === 0) {
    return undefined;
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}
