// @vitest-environment jsdom
import './test-setup';

import { act, createElement } from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { dictionary, matches } from './dictionary';
import { catalogData, projectData } from './catalog-data';
import coverage from './coverage.json';
import { exampleLoaders } from './example-loaders';

describe('official component/example coverage', () => {
  it('makes every local example reachable from the dictionary', () => {
    const entries = [...catalogData, ...projectData];
    expect(dictionary).toHaveLength(entries.length);
    expect(new Set(dictionary.map((item) => item.id))).toEqual(
      new Set(entries.map((item) => item.id)),
    );
    const sources = dictionary.flatMap((item) => item.examples.map((example) => example.source));
    expect(new Set(sources)).toEqual(new Set(Object.keys(exampleLoaders)));
    expect(dictionary.filter((item) => matches(item, '켜고 끄기')).map((item) => item.id)).toEqual([
      'switch',
    ]);
  });

  it('includes every component and documented example in the reference snapshot', () => {
    expect(catalogData).toHaveLength(52);
    expect(catalogData.reduce((count, component) => count + component.examples.length, 0)).toBe(
      474,
    );
    for (const component of coverage.components) {
      const entry = catalogData.find((item) => item.id === component.id);
      expect(entry?.examples.map((example) => example.id)).toEqual(component.examples);
      for (const example of entry?.examples ?? [])
        expect(example.source in exampleLoaders).toBe(true);
    }
  });
});

describe('documented examples mount and release their effects', () => {
  for (const [name, load] of Object.entries(exampleLoaders)) {
    it(name, async () => {
      const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
      const { default: Demo } = await load();
      let result: ReturnType<typeof render> | undefined;
      try {
        await act(async () => {
          result = render(createElement(Demo));
          await Promise.resolve();
        });
        expect(result?.container.childNodes.length).toBeGreaterThan(0);
        await act(async () => result?.unmount());
        const failures = errors.mock.calls.filter((args) =>
          args.some(
            (value) =>
              typeof value === 'string' &&
              /maximum update depth|not wrapped in act|uncontrolled|controlled input|validateDOMNesting|cannot be a descendant|hydration|does not recognize/i.test(
                value,
              ),
          ),
        );
        expect(failures, name).toEqual([]);
      } finally {
        result?.unmount();
        errors.mockRestore();
      }
    });
  }
});
