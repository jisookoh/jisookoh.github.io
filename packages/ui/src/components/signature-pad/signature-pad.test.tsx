import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { SignaturePad as PublicSignaturePad } from '@repo/ui';

import { SignaturePad, SignaturePadRoot, signaturePadRecipe } from './index';
import type { SignaturePadHiddenInputProps, SignaturePadRootProps } from './index';

const rootTypeExample: SignaturePadRootProps = {
  defaultPaths: ['M0 0L10 10'],
  name: 'signature',
  readOnly: false,
};
const hiddenInputTypeExample: SignaturePadHiddenInputProps = {
  form: 'approval-form',
  value: '',
};
void rootTypeExample;
void hiddenInputTypeExample;

interface SignaturePadFixtureProps extends Pick<
  SignaturePadRootProps,
  'defaultPaths' | 'disabled' | 'name' | 'onDraw' | 'onDrawEnd' | 'paths' | 'readOnly' | 'required'
> {
  form?: string;
}

function SignaturePadFixture({
  defaultPaths = ['M10 20L90 20'],
  disabled,
  form,
  name = 'signature',
  onDraw,
  onDrawEnd,
  paths,
  readOnly,
  required,
}: SignaturePadFixtureProps) {
  return (
    <SignaturePad.Root
      defaultPaths={defaultPaths}
      disabled={disabled}
      name={name}
      onDraw={onDraw}
      onDrawEnd={onDrawEnd}
      paths={paths}
      readOnly={readOnly}
      required={required}
      translations={{ clearTrigger: 'Clear signature', control: 'Signature canvas' }}
    >
      <SignaturePad.Label>Approval signature</SignaturePad.Label>
      <SignaturePad.Control>
        <SignaturePad.Segment />
        <SignaturePad.Guide />
      </SignaturePad.Control>
      <SignaturePad.ClearTrigger>Clear signature</SignaturePad.ClearTrigger>
      <SignaturePad.Context>
        {(context) => <SignaturePad.HiddenInput form={form} value={context.paths.join(';')} />}
      </SignaturePad.Context>
    </SignaturePad.Root>
  );
}

describe('SignaturePad', () => {
  it('is available from the package public API', () => {
    expect(PublicSignaturePad.Root).toBe(SignaturePad.Root);
  });

  it('renders its SVG anatomy and exposes an accessible application control', () => {
    const { container } = render(<SignaturePadFixture />);
    const control = screen.getByRole('application', { name: 'Signature canvas' });

    expect(control.getAttribute('aria-label')).toBe('Signature canvas');
    expect(control.getAttribute('aria-roledescription')).toBe('signature pad');
    expect(container.querySelector('[data-part="segment"] path')).not.toBeNull();
    expect(container.querySelector('[data-part="guide"]')).not.toBeNull();
  });

  it('clears uncontrolled paths from its keyboard-operable trigger', async () => {
    const user = userEvent.setup();
    const { container } = render(<SignaturePadFixture />);
    const clearTrigger = screen.getByRole('button', { name: 'Clear signature' });

    clearTrigger.focus();
    await user.keyboard('{Enter}');

    expect(container.querySelector('[data-part="segment"] path')).toBeNull();
    expect((container.querySelector('input[name="signature"]') as HTMLInputElement).value).toBe('');
  });

  it('produces the same path model from pointer input', async () => {
    const onDraw = vi.fn();
    const onDrawEnd = vi.fn();
    render(<SignaturePadFixture defaultPaths={[]} onDraw={onDraw} onDrawEnd={onDrawEnd} />);
    const control = screen.getByRole('application', { name: 'Signature canvas' });
    Object.defineProperties(control, {
      getBoundingClientRect: {
        configurable: true,
        value: () =>
          ({
            bottom: 100,
            height: 100,
            left: 0,
            right: 100,
            top: 0,
            width: 100,
            x: 0,
            y: 0,
          }) as DOMRect,
      },
      hasPointerCapture: { configurable: true, value: () => true },
      releasePointerCapture: { configurable: true, value: () => undefined },
      setPointerCapture: { configurable: true, value: () => undefined },
    });

    fireEvent.pointerDown(control, {
      button: 0,
      clientX: 10,
      clientY: 20,
      pointerId: 1,
      pressure: 0.5,
    });
    await act(async () => Promise.resolve());
    fireEvent.pointerMove(document, {
      clientX: 60,
      clientY: 50,
      pointerId: 1,
      pressure: 0.5,
    });
    fireEvent.pointerUp(document, { pointerId: 1 });

    await waitFor(() => expect(onDraw).toHaveBeenCalled());
    expect(onDrawEnd).toHaveBeenCalledWith(
      expect.objectContaining({ paths: expect.arrayContaining([expect.any(String)]) }),
    );
  });

  it('keeps controlled paths caller-owned and preserves native form fields', async () => {
    const user = userEvent.setup();
    render(
      <>
        <form id="approval-form" data-testid="approval-form" />
        <SignaturePadFixture form="approval-form" paths={['M5 5L50 50']} required />
      </>,
    );

    await user.click(screen.getByRole('button', { name: 'Clear signature' }));
    const form = screen.getByTestId('approval-form') as HTMLFormElement;
    const input = document.querySelector('input[name="signature"]') as HTMLInputElement;

    expect(input.required).toBe(true);
    expect(input.form).toBe(form);
    expect(new FormData(form).get('signature')).toBe('M5 5L50 50');
  });

  it('propagates disabled and readonly behavior without duplicating Ark state', () => {
    const { container, rerender } = render(<SignaturePadFixture disabled />);
    let root = container.querySelector('[data-part="root"]');
    let clearTrigger = screen.getByRole('button', { name: 'Clear signature' });
    expect(root?.hasAttribute('data-disabled')).toBe(true);
    expect(clearTrigger.hasAttribute('disabled')).toBe(true);

    rerender(<SignaturePadFixture readOnly />);
    root = container.querySelector('[data-part="root"]');
    clearTrigger = screen.getByRole('button', { name: 'Clear signature' });
    expect(root?.hasAttribute('data-readonly')).toBe(true);
    expect(
      screen.getByRole('application', { name: 'Signature canvas' }).hasAttribute('data-disabled'),
    ).toBe(false);
    expect(clearTrigger.hasAttribute('disabled')).toBe(false);
  });

  it('forwards refs, merges static variants and guards styled parts', () => {
    const rootRef = createRef<HTMLDivElement>();
    const expectedClass = signaturePadRecipe({
      size: 'lg',
      variant: 'subtle',
    }).root;
    const { unmount } = render(
      <SignaturePadRoot ref={rootRef} className="consumer-class" size="lg" variant="subtle">
        <SignaturePad.Control>
          <SignaturePad.Segment />
        </SignaturePad.Control>
      </SignaturePadRoot>,
    );

    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    unmount();
    expect(() => render(<SignaturePad.HiddenInput value="" />)).toThrow(
      'SignaturePad compound components must be used within SignaturePad.Root or SignaturePad.RootProvider.',
    );
  });

  it('renders and hydrates deterministic paths', async () => {
    const markup = renderToString(<SignaturePadFixture />);
    expect(markup).toContain('data-scope="signature-pad"');
    const container = document.createElement('div');
    container.innerHTML = markup;
    document.body.append(container);
    const errors: unknown[][] = [];
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, <SignaturePadFixture />);
    await act(async () => Promise.resolve());
    expect(
      errors.some((args) =>
        args.some(
          (value) => typeof value === 'string' && value.toLowerCase().includes('hydration'),
        ),
      ),
    ).toBe(false);
    await act(async () => root.unmount());
    consoleError.mockRestore();
    container.remove();
  });
});
