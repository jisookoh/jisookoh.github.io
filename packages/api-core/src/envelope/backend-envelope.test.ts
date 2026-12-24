import { describe, expect, it } from 'vitest';

import { ApiError } from '../error';
import { parseBackendEnvelope, unwrapBackendEnvelope } from './backend-envelope';

const memberSchema = {
  safeParse(value: unknown) {
    if (
      typeof value === 'object' &&
      value !== null &&
      'name' in value &&
      typeof value.name === 'string'
    ) {
      return { success: true, data: { name: value.name } } as const;
    }

    return { success: false, error: new TypeError('invalid member') } as const;
  },
};

describe('backend envelope', () => {
  it('unwraps default success code 2000 into schema-checked domain data', () => {
    expect(unwrapBackendEnvelope({ code: 2000, result: { name: '관리자' } }, memberSchema)).toEqual(
      {
        name: '관리자',
      },
    );
  });

  it('supports an explicit success flag when the optional code is absent', () => {
    expect(
      unwrapBackendEnvelope({ success: true, result: { name: '관리자' } }, memberSchema),
    ).toEqual({ name: '관리자' });
  });

  it('keeps the business code while replacing an upstream message by default', () => {
    expect(() =>
      unwrapBackendEnvelope(
        { code: 4013, httpStatusCode: 401, message: 'raw backend details' },
        memberSchema,
      ),
    ).toThrowError(
      expect.objectContaining<Partial<ApiError>>({
        code: '4013',
        status: 401,
        message: '로그인이 필요하거나 세션이 만료되었습니다.',
      }),
    );
  });

  it('allows an application-owned Korean error mapper', () => {
    expect(() =>
      unwrapBackendEnvelope({ code: 4031, message: 'blocked' }, memberSchema, {
        messageForError: ({ code }) => (code === 4031 ? '접근이 제한된 계정입니다.' : undefined),
      }),
    ).toThrowError('접근이 제한된 계정입니다.');
  });

  it('never turns a failed business envelope into a successful HTTP status', () => {
    let caught: unknown;

    try {
      unwrapBackendEnvelope(
        { code: 2045, httpStatusCode: 200, message: 'invalid credentials' },
        memberSchema,
      );
    } catch (error) {
      caught = error;
    }

    expect(caught).toBeInstanceOf(ApiError);
    expect(caught).toMatchObject({ code: '2045', status: 400 });
    const status = (caught as ApiError).status;
    expect(status < 200 || status >= 300).toBe(true);
  });

  it('allows application-owned status and code mappings for business failures', () => {
    expect(() =>
      unwrapBackendEnvelope({ code: 2045, httpStatusCode: 200 }, memberSchema, {
        statusForError: ({ code }) => (code === 2045 ? 401 : undefined),
        codeForError: ({ code }) => (code === 2045 ? 'INVALID_CREDENTIALS' : undefined),
      }),
    ).toThrowError(
      expect.objectContaining<Partial<ApiError>>({ code: 'INVALID_CREDENTIALS', status: 401 }),
    );
  });

  it('rejects an invalid success status returned by statusForError', () => {
    expect(() =>
      unwrapBackendEnvelope({ code: 2045 }, memberSchema, {
        statusForError: () => 200,
      }),
    ).toThrowError(TypeError);
  });

  it('rejects values that are not recognizable envelopes', () => {
    expect(() => parseBackendEnvelope({ unrelated: true })).toThrowError(
      expect.objectContaining<Partial<ApiError>>({ code: 'INVALID_RESPONSE', status: 502 }),
    );
  });
});
