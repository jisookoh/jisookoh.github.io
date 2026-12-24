import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import { composeRefs } from './compose-refs';
import { createComponentStyleContext } from './create-component-style-context';
import { createStrictContext } from './create-strict-context';
import { mergeClassNames } from './merge-class-names';

describe('shared component foundations', () => {
  it('throws a clear error when a strict context is read outside its provider', () => {
    const exampleContext = createStrictContext<string>({
      displayName: 'ExampleContext',
    });

    function Consumer() {
      return <span>{exampleContext.useContext()}</span>;
    }

    expect(() => render(<Consumer />)).toThrow(
      'ExampleContext must be used within its corresponding Provider.',
    );
  });

  it('preserves its generic value inside the provider', () => {
    const exampleContext = createStrictContext<{ label: string }>({
      displayName: 'ExampleContext',
    });

    function Consumer() {
      const value = exampleContext.useContext();
      return <span>{value.label}</span>;
    }

    render(
      <exampleContext.Provider value={{ label: 'available' }}>
        <Consumer />
      </exampleContext.Provider>,
    );

    expect(screen.getByText('available')).toBeTruthy();
  });

  it('creates isolated, typed style contexts without adding DOM wrappers', () => {
    const firstContext = createComponentStyleContext<{ root: string }>({
      componentName: 'First',
    });
    const secondContext = createComponentStyleContext<{ root: string }>({
      componentName: 'Second',
    });

    function FirstConsumer() {
      return <button className={firstContext.useStyles().root}>Save</button>;
    }

    const view = render(
      <firstContext.Provider value={{ root: 'first-root' }}>
        <FirstConsumer />
      </firstContext.Provider>,
    );

    expect(screen.getByRole('button', { name: 'Save' }).className).toBe('first-root');
    expect(view.container.innerHTML).toBe('<button class="first-root">Save</button>');

    function SecondConsumer() {
      secondContext.useStyles();
      return null;
    }

    expect(() =>
      render(
        <firstContext.Provider value={{ root: 'first-root' }}>
          <SecondConsumer />
        </firstContext.Provider>,
      ),
    ).toThrow('Second compound components must be used within Second.Root or Second.RootProvider.');
  });

  it('preserves component-specific provider guidance', () => {
    const toastContext = createComponentStyleContext<{ root: string }>({
      componentName: 'Toast',
      errorMessage: 'Toast compound components must be rendered inside Toast.Toaster.',
    });

    function Consumer() {
      toastContext.useStyles();
      return null;
    }

    expect(() => render(<Consumer />)).toThrow(
      'Toast compound components must be rendered inside Toast.Toaster.',
    );
  });

  it('composes callback and object refs with React cleanup semantics', () => {
    const objectRef = createRef<HTMLButtonElement>();
    let callbackNode: HTMLButtonElement | null = null;
    const callbackRef = (node: HTMLButtonElement | null) => {
      callbackNode = node;
      return () => {
        callbackNode = null;
      };
    };
    const ref = composeRefs(objectRef, callbackRef);
    const node = document.createElement('button');

    const cleanupRef = ref(node);

    expect(objectRef.current).toBe(node);
    expect(callbackNode).toBe(node);

    if (typeof cleanupRef === 'function') {
      cleanupRef();
    }

    expect(objectRef.current).toBeNull();
    expect(callbackNode).toBeNull();
  });

  it('combines recipe and consumer classes without dropping either', () => {
    expect(mergeClassNames('recipe-class', undefined, 'consumer-class')).toBe(
      'recipe-class consumer-class',
    );
  });
});
