'use client';
import { lazy, type ComponentType } from 'react';
import type { ExampleOptions } from './options';
import type { exampleLoaders } from './example-loaders';

type Source = keyof typeof exampleLoaders;
type DemoModule = { default: ComponentType<ExampleOptions>; descriptions: Record<string, string> };

function createExample(source: Source, locale: string) {
  const [component, name] = source.split('/');
  const load = (): Promise<DemoModule> =>
    import(`../../../../.catalog/examples/${locale}/${component}/${name}.tsx`);
  return {
    Demo: lazy(load),
    Description: lazy(async () => {
      const { descriptions } = await load();
      return { default: ({ id }: { id: string }) => descriptions[id] ?? null };
    }),
  };
}
const components = new Map<string, ReturnType<typeof createExample>>();
export function getExample(source: Source, locale: string) {
  const key = locale + '/' + source;
  const cached = components.get(key);
  if (cached) return cached;
  const example = createExample(source, locale);
  components.set(key, example);
  return example;
}
