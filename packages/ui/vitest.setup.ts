import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

class ResizeObserverMock implements ResizeObserver {
  readonly #callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.#callback = callback;
  }

  disconnect(): void {}

  observe(target: Element): void {
    const contentRect = target.getBoundingClientRect();
    if (contentRect.width <= 0 || contentRect.height <= 0) return;
    const size = {
      blockSize: contentRect.height,
      inlineSize: contentRect.width,
    };
    const entry = {
      borderBoxSize: [size],
      contentBoxSize: [size],
      contentRect,
      devicePixelContentBoxSize: [size],
      target,
    } as unknown as ResizeObserverEntry;
    this.#callback([entry], this);
  }

  unobserve(): void {}
}

class IntersectionObserverMock implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = '';
  readonly thresholds = [];

  disconnect(): void {}

  observe(): void {}

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  unobserve(): void {}
}

Object.defineProperty(globalThis, 'ResizeObserver', {
  configurable: true,
  value: ResizeObserverMock,
  writable: true,
});

Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
  configurable: true,
  value: () => undefined,
  writable: true,
});

Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
  configurable: true,
  value: () => undefined,
  writable: true,
});

Object.defineProperty(globalThis, 'IntersectionObserver', {
  configurable: true,
  value: IntersectionObserverMock,
  writable: true,
});

if (!globalThis.CSS) {
  Object.defineProperty(globalThis, 'CSS', {
    configurable: true,
    value: {},
    writable: true,
  });
}

Object.defineProperty(globalThis.CSS, 'escape', {
  configurable: true,
  value: (value: string) => value.replace(/[^a-zA-Z0-9_-]/g, (character) => `\\${character}`),
  writable: true,
});

Object.defineProperty(globalThis, 'visualViewport', {
  configurable: true,
  value: {
    addEventListener: () => undefined,
    height: 768,
    offsetLeft: 0,
    offsetTop: 0,
    pageLeft: 0,
    pageTop: 0,
    removeEventListener: () => undefined,
    scale: 1,
    width: 1024,
  },
  writable: true,
});

afterEach(() => {
  cleanup();
});
