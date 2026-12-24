import { describe, expect, it } from 'vitest';

import {
  hasClientSuppliedCredentialHeader,
  selectGatewayRequestHeaders,
  selectGatewayResponseHeaders,
} from './headers';

describe('gateway header policy', () => {
  it('browser credential header를 감지하고 전달하지 않는다', () => {
    const input = new Headers({
      authorization: 'Bearer browser-token',
      cookie: 'sid=secret',
      'content-type': 'application/json',
      'idempotency-key': 'operation-1',
    });

    expect(hasClientSuppliedCredentialHeader(input)).toBe(true);
    expect(Object.fromEntries(selectGatewayRequestHeaders(input))).toEqual({
      'content-type': 'application/json',
      'idempotency-key': 'operation-1',
    });
  });

  it('upstream Set-Cookie를 browser에 전달하지 않는다', () => {
    const output = selectGatewayResponseHeaders(
      new Headers({
        'content-type': 'application/json',
        'set-cookie': 'jwt=secret',
      }),
    );

    expect(output.get('set-cookie')).toBeNull();
    expect(output.get('cache-control')).toBe('no-store');
  });
});
