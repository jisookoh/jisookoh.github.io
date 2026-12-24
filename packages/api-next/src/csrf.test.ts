import { describe, expect, it } from 'vitest';

import { validateCsrfRequest } from './csrf';

function request(method: string, headers: HeadersInit = {}): Request {
  return new Request('https://admin.example.com/api/test', { method, headers });
}

describe('validateCsrfRequest', () => {
  it('safe method는 source header 없이 허용한다', () => {
    expect(validateCsrfRequest(request('GET'))).toEqual({ ok: true });
  });

  it('동일 origin의 상태 변경 요청을 허용한다', () => {
    expect(validateCsrfRequest(request('POST', { origin: 'https://admin.example.com' }))).toEqual({
      ok: true,
    });
  });

  it('cross-site 상태 변경 요청을 거부한다', () => {
    expect(
      validateCsrfRequest(
        request('POST', {
          origin: 'https://attacker.example',
          'sec-fetch-site': 'cross-site',
        }),
      ),
    ).toEqual({ ok: false, reason: 'CROSS_SITE_REQUEST' });
  });

  it('Origin이 없으면 Referer origin을 검사한다', () => {
    expect(
      validateCsrfRequest(request('DELETE', { referer: 'https://admin.example.com/accounts/1' })),
    ).toEqual({ ok: true });
  });
});
