import { describe, expect, it } from 'vitest';

import { buildLoginRedirect, clearQueryClientForSessionExpiry } from './session-expiry-bridge';

describe('buildLoginRedirect', () => {
  it('검증된 내부 returnTo만 보존한다', () => {
    expect(buildLoginRedirect('/sign-in', '/accounts?page=2')).toBe(
      '/sign-in?returnTo=%2Faccounts%3Fpage%3D2',
    );
    expect(buildLoginRedirect('/sign-in', 'https://attacker.example')).toBe('/sign-in');
    expect(buildLoginRedirect('/sign-in', '//attacker.example')).toBe('/sign-in');
    expect(buildLoginRedirect('/sign-in', '/sign-in?returnTo=%2Faccounts')).toBe('/sign-in');
  });
});

describe('clearQueryClientForSessionExpiry', () => {
  it('진행 요청을 취소한 뒤 cache를 비운다', async () => {
    const events: string[] = [];

    await clearQueryClientForSessionExpiry({
      cancelQueries: async () => {
        events.push('cancel');
      },
      clear: () => {
        events.push('clear');
      },
    });

    expect(events).toEqual(['cancel', 'clear']);
  });
});
