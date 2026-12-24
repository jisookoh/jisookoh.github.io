import { describe, expect, it, vi } from 'vitest';

import { emitApiServerObservation, type ApiServerObservation } from './api-server-observability';

describe('emitApiServerObservation', () => {
  const observation: ApiServerObservation = {
    name: 'gateway.request.completed',
    outcome: 'success',
    status: 200,
    durationMs: 12,
  };

  it('delivers a frozen privacy-safe observation', () => {
    const listener = vi.fn();

    emitApiServerObservation(listener, observation);

    expect(listener).toHaveBeenCalledWith(observation);
    expect(Object.isFrozen(listener.mock.calls[0]?.[0])).toBe(true);
    expect(Object.keys(listener.mock.calls[0]?.[0] ?? {})).toEqual([
      'name',
      'outcome',
      'status',
      'durationMs',
    ]);
  });

  it('isolates synchronous and asynchronous listener failures', async () => {
    expect(() =>
      emitApiServerObservation(() => {
        throw new Error('sync observer failure');
      }, observation),
    ).not.toThrow();

    emitApiServerObservation(async () => {
      throw new Error('async observer failure');
    }, observation);
    await Promise.resolve();
    await Promise.resolve();
  });
});
