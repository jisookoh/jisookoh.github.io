import { configureModalLabels, modalStore } from '@repo/hooks';
import { describe, expect, it } from 'vitest';

describe('localized modal defaults', () => {
  it('translates direct store confirmation labels while preserving explicit overrides', async () => {
    const cleanup = configureModalLabels({ cancel: '取消', confirm: '确认' });
    try {
      const result = modalStore.confirm({ title: 'Test' });
      const entry = modalStore.getSnapshot().at(-1);
      expect(entry?.actions.map((action) => action.label)).toEqual(['取消', '确认']);
      expect(entry?.actions.map((action) => action.defaultLabel)).toEqual(['cancel', 'confirm']);
      if (entry) {
        modalStore.close(entry.id);
        modalStore.remove(entry.id);
      }
      expect(await result).toBe(false);

      const custom = modalStore.confirm({
        title: 'Test',
        cancelLabel: 'Cancel custom',
        confirmLabel: 'Confirm custom',
      });
      const customEntry = modalStore.getSnapshot().at(-1);
      expect(customEntry?.actions.map((action) => action.label)).toEqual([
        'Cancel custom',
        'Confirm custom',
      ]);
      expect(customEntry?.actions.every((action) => action.defaultLabel === undefined)).toBe(true);
      if (customEntry) {
        modalStore.close(customEntry.id);
        modalStore.remove(customEntry.id);
      }
      expect(await custom).toBe(false);
    } finally {
      cleanup();
    }
  });
});
