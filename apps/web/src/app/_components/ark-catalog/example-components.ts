'use client';

import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { ExampleOptions } from './options';
import { exampleLoaders } from './example-loaders';

type Source = keyof typeof exampleLoaders;
const components = new Map<Source, LazyExoticComponent<ComponentType<ExampleOptions>>>();

export function getExampleComponent(source: Source) {
  const cached = components.get(source);
  if (cached) return cached;
  if (!Object.hasOwn(exampleLoaders, source)) throw new Error('등록되지 않은 예제입니다.');
  const component = lazy<ComponentType<ExampleOptions>>(exampleLoaders[source]);
  components.set(source, component);
  return component;
}
