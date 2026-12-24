import { describe, expect, it } from 'vitest';

import { assertBrowserSafeAuthBody } from './public-body';

describe('assertBrowserSafeAuthBody', () => {
  it('일반 사용자 정보를 허용한다', () => {
    expect(() =>
      assertBrowserSafeAuthBody({ member: { id: 'member-1', roles: ['admin'] } }),
    ).not.toThrow();
  });

  it('중첩된 token 필드를 거부한다', () => {
    expect(() => assertBrowserSafeAuthBody({ member: { accessToken: 'must-not-leak' } })).toThrow(
      '민감한 필드',
    );
    expect(() =>
      assertBrowserSafeAuthBody({ payload: { refresh_token: 'must-not-leak' } }),
    ).toThrow('민감한 필드');
    expect(() => assertBrowserSafeAuthBody({ token: 'must-not-leak' })).toThrow('민감한 필드');
    expect(() => assertBrowserSafeAuthBody({ jwt: 'must-not-leak' })).toThrow('민감한 필드');
    expect(() => assertBrowserSafeAuthBody({ idToken: 'must-not-leak' })).toThrow('민감한 필드');
    expect(() => assertBrowserSafeAuthBody({ password: 'must-not-leak' })).toThrow('민감한 필드');
    expect(() => assertBrowserSafeAuthBody({ credential: 'must-not-leak' })).toThrow('민감한 필드');
  });
});
