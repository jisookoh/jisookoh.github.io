import { describe, expect, it } from 'vitest';

import { validateGatewayRequestBody } from './gateway-request-body';

const encode = (value: string): Uint8Array => new TextEncoder().encode(value);

describe('validateGatewayRequestBody', () => {
  it('accepts no body for none mode and rejects a supplied body', () => {
    expect(validateGatewayRequestBody('none', new Headers(), undefined)).toBeNull();
    expect(validateGatewayRequestBody('none', new Headers(), new Uint8Array())).toBeNull();

    const error = validateGatewayRequestBody('none', new Headers(), encode('{}'));
    expect(error).toMatchObject({ code: 'UNEXPECTED_REQUEST_BODY', status: 400 });
  });

  it('accepts valid application/json with parameters', () => {
    expect(
      validateGatewayRequestBody(
        'json',
        new Headers({ 'content-type': 'Application/JSON; charset=utf-8' }),
        encode('{"name":"main"}'),
      ),
    ).toBeNull();
  });

  it('rejects missing, malformed, and incorrectly typed JSON bodies', () => {
    expect(
      validateGatewayRequestBody(
        'json',
        new Headers({ 'content-type': 'application/json' }),
        undefined,
      ),
    ).toMatchObject({ code: 'REQUEST_BODY_REQUIRED', status: 400 });
    expect(
      validateGatewayRequestBody(
        'json',
        new Headers({ 'content-type': 'text/plain' }),
        encode('{}'),
      ),
    ).toMatchObject({ code: 'UNSUPPORTED_MEDIA_TYPE', status: 415 });
    expect(
      validateGatewayRequestBody(
        'json',
        new Headers({ 'content-type': 'application/json' }),
        encode('{'),
      ),
    ).toMatchObject({ code: 'INVALID_JSON_BODY', status: 400 });
  });

  it('requires a multipart boundary and a non-empty body', () => {
    expect(
      validateGatewayRequestBody(
        'multipart',
        new Headers({ 'content-type': 'multipart/form-data; boundary=upload-boundary' }),
        encode('--upload-boundary--\r\n'),
      ),
    ).toBeNull();
    expect(
      validateGatewayRequestBody(
        'multipart',
        new Headers({ 'content-type': 'multipart/form-data' }),
        encode('payload'),
      ),
    ).toMatchObject({ code: 'UNSUPPORTED_MEDIA_TYPE', status: 415 });
    expect(
      validateGatewayRequestBody(
        'multipart',
        new Headers({ 'content-type': 'multipart/form-data; boundary=upload-boundary' }),
        undefined,
      ),
    ).toMatchObject({ code: 'REQUEST_BODY_REQUIRED', status: 400 });
  });
});
