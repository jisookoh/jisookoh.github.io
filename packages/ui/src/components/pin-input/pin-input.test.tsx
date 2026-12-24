import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { PinInput as PublicPinInput } from '@repo/ui';
import type {
  PinInputInputProps as PublicPinInputInputProps,
  PinInputRootProps as PublicPinInputRootProps,
} from '@repo/ui';

import { PinInput, PinInputRoot, pinInputRecipe } from './index';
import type { PinInputInputProps, PinInputRootProps, PinInputRootProviderProps } from './index';

const inputTypeExample: PinInputInputProps = { index: 0 };
const rootTypeExample: PinInputRootProps = {
  count: 4,
  defaultValue: ['1', '2'],
  name: 'verificationCode',
  otp: true,
};
const rootProviderTypeExample: PinInputRootProviderProps['value'] | undefined = undefined;
const publicInputTypeExample: PublicPinInputInputProps = { index: 1 };
const publicRootTypeExample: PublicPinInputRootProps = {
  count: 6,
  value: ['', '', '', '', '', ''],
};
void inputTypeExample;
void rootTypeExample;
void rootProviderTypeExample;
void publicInputTypeExample;
void publicRootTypeExample;

const pinInputIndices = [0, 1, 2, 3] as const;

interface PinInputFixtureProps extends Pick<
  PinInputRootProps,
  | 'defaultValue'
  | 'disabled'
  | 'form'
  | 'invalid'
  | 'name'
  | 'onValueChange'
  | 'onValueComplete'
  | 'onValueInvalid'
  | 'readOnly'
  | 'required'
  | 'value'
> {
  className?: string;
}

function PinInputFixture({
  className,
  defaultValue,
  disabled,
  form,
  invalid,
  name,
  onValueChange,
  onValueComplete,
  onValueInvalid,
  readOnly,
  required,
  value,
}: PinInputFixtureProps) {
  return (
    <PinInput.Root
      className={className}
      count={pinInputIndices.length}
      defaultValue={defaultValue}
      disabled={disabled}
      form={form}
      invalid={invalid}
      name={name}
      onValueChange={onValueChange}
      onValueComplete={onValueComplete}
      onValueInvalid={onValueInvalid}
      otp
      readOnly={readOnly}
      required={required}
      value={value}
    >
      <PinInput.Label>Verification code</PinInput.Label>
      <PinInput.Control>
        {pinInputIndices.map((index) => (
          <PinInput.Input key={index} index={index} />
        ))}
      </PinInput.Control>
      <PinInput.HiddenInput />
    </PinInput.Root>
  );
}

function getPinInputs() {
  return pinInputIndices.map((index) =>
    screen.getByRole('textbox', {
      name: `pin code ${index + 1} of ${pinInputIndices.length}`,
    }),
  ) as [HTMLInputElement, HTMLInputElement, HTMLInputElement, HTMLInputElement];
}

describe('PinInput', () => {
  it('renders labelled OTP inputs with deterministic ARIA and mobile attributes', async () => {
    const user = userEvent.setup();
    const { container } = render(<PinInputFixture />);
    const inputs = getPinInputs();

    expect(inputs.map((input) => input.tabIndex)).toEqual([0, -1, -1, -1]);
    expect(inputs[0].getAttribute('inputmode')).toBe('numeric');
    expect(inputs[0].getAttribute('autocomplete')).toBe('one-time-code');
    expect(inputs[3].getAttribute('enterkeyhint')).toBe('done');

    await user.click(screen.getByText('Verification code'));
    expect(document.activeElement).toBe(inputs[0]);
    expect(container.querySelector('[data-scope="pin-input"][data-part="root"]')).not.toBeNull();
  });

  it('supports uncontrolled entry, roving focus and completion', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onValueComplete = vi.fn();
    const { container } = render(
      <PinInputFixture onValueChange={onValueChange} onValueComplete={onValueComplete} />,
    );
    const inputs = getPinInputs();

    await user.click(inputs[0]);
    await user.keyboard('1234');

    expect(inputs.map((input) => input.value)).toEqual(['1', '2', '3', '4']);
    expect(document.activeElement).toBe(inputs[3]);
    expect(onValueChange).toHaveBeenLastCalledWith({
      value: ['1', '2', '3', '4'],
      valueAsString: '1234',
    });
    expect(onValueComplete).toHaveBeenCalledWith({
      value: ['1', '2', '3', '4'],
      valueAsString: '1234',
    });
    expect(
      container
        .querySelector('[data-scope="pin-input"][data-part="root"]')
        ?.hasAttribute('data-complete'),
    ).toBe(true);
  });

  it('keeps controlled values caller-owned while reporting the proposed value', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<PinInputFixture onValueChange={onValueChange} value={['1', '', '', '']} />);
    const inputs = getPinInputs();

    await user.click(inputs[1]);
    await user.keyboard('2');

    expect(onValueChange).toHaveBeenCalledWith({
      value: ['1', '2', '', ''],
      valueAsString: '12',
    });
    expect(inputs.map((input) => input.value)).toEqual(['1', '', '', '']);
  });

  it('supports arrows, Home/End, Backspace and Delete without duplicating Ark state', async () => {
    const user = userEvent.setup();
    render(<PinInputFixture defaultValue={['1', '2', '3', '4']} />);
    const inputs = getPinInputs();

    await user.click(inputs[1]);
    await user.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(inputs[2]);

    await user.keyboard('{ArrowLeft}{Home}');
    expect(document.activeElement).toBe(inputs[0]);

    await user.keyboard('{End}');
    expect(document.activeElement).toBe(inputs[3]);

    await user.keyboard('{Backspace}');
    expect(inputs.map((input) => input.value)).toEqual(['1', '2', '3', '']);
    expect(document.activeElement).toBe(inputs[2]);

    await user.keyboard('{Home}{Delete}');
    expect(inputs.map((input) => input.value)).toEqual(['2', '3', '', '']);
  });

  it('distributes valid paste, reports invalid paste and completes once', async () => {
    const user = userEvent.setup();
    const onValueComplete = vi.fn();
    const onValueInvalid = vi.fn();
    render(<PinInputFixture onValueComplete={onValueComplete} onValueInvalid={onValueInvalid} />);
    const inputs = getPinInputs();

    await user.click(inputs[0]);
    await user.paste('9876');

    await waitFor(() => {
      expect(inputs.map((input) => input.value)).toEqual(['9', '8', '7', '6']);
    });
    expect(onValueComplete).toHaveBeenCalledWith({
      value: ['9', '8', '7', '6'],
      valueAsString: '9876',
    });

    await user.keyboard('{Home}');
    await user.paste('not-a-pin');
    expect(onValueInvalid).toHaveBeenCalledWith({
      index: 0,
      value: 'not-a-pin',
    });
    expect(inputs.map((input) => input.value)).toEqual(['9', '8', '7', '6']);
  });

  it('serializes one hidden value, preserves the form owner and submits on Enter', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn<(event: React.FormEvent<HTMLFormElement>) => void>((event) => {
      event.preventDefault();
    });
    render(
      <>
        <form id="verification-form" onSubmit={onSubmit} data-testid="verification-form" />
        <PinInputFixture
          defaultValue={['4', '2', '8', '1']}
          form="verification-form"
          name="verificationCode"
          required
        />
      </>,
    );
    const form = screen.getByTestId('verification-form') as HTMLFormElement;
    const inputs = getPinInputs();
    const hiddenInput = document.querySelector(
      'input[name="verificationCode"]',
    ) as HTMLInputElement | null;

    expect(hiddenInput?.form).toBe(form);
    expect(hiddenInput?.required).toBe(true);
    expect(new FormData(form).getAll('verificationCode')).toEqual(['4281']);
    expect(inputs.every((input) => input.name === '')).toBe(true);

    await user.click(inputs[3]);
    await user.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it('propagates disabled, invalid and read-only state to the relevant DOM parts', () => {
    const { container, rerender } = render(
      <form data-testid="state-form">
        <PinInputFixture disabled invalid name="pin" required />
      </form>,
    );
    let inputs = getPinInputs();
    let root = container.querySelector('[data-scope="pin-input"][data-part="root"]');
    let hiddenInput = container.querySelector('input[name="pin"]') as HTMLInputElement;

    expect(root?.hasAttribute('data-disabled')).toBe(true);
    expect(root?.hasAttribute('data-invalid')).toBe(true);
    expect(inputs.every((input) => input.disabled)).toBe(true);
    expect(inputs.every((input) => input.getAttribute('aria-invalid') === 'true')).toBe(true);
    expect(hiddenInput.disabled).toBe(true);
    expect(new FormData(screen.getByTestId('state-form') as HTMLFormElement).get('pin')).toBeNull();

    rerender(<PinInputFixture readOnly />);
    inputs = getPinInputs();
    root = container.querySelector('[data-scope="pin-input"][data-part="root"]');
    hiddenInput = container.querySelector('input[aria-hidden="true"]') as HTMLInputElement;
    expect(root?.hasAttribute('data-readonly')).toBe(true);
    expect(inputs.every((input) => input.readOnly)).toBe(true);
    expect(hiddenInput.readOnly).toBe(true);
  });

  it('forwards refs, merges consumer classes and exposes static recipe variants publicly', () => {
    const rootRef = createRef<HTMLDivElement>();
    const controlRef = createRef<HTMLDivElement>();
    const inputRef = createRef<HTMLInputElement>();
    const hiddenInputRef = createRef<HTMLInputElement>();
    const expectedClass = pinInputRecipe({ size: 'lg', variant: 'subtle' }).root;

    render(
      <PinInputRoot ref={rootRef} count={1} size="lg" variant="subtle" className="consumer-class">
        <PinInput.Control ref={controlRef}>
          <PinInput.Input ref={inputRef} index={0} />
        </PinInput.Control>
        <PinInput.HiddenInput ref={hiddenInputRef} />
      </PinInputRoot>,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(controlRef.current).toBeInstanceOf(HTMLDivElement);
    expect(inputRef.current).toBeInstanceOf(HTMLInputElement);
    expect(hiddenInputRef.current).toBeInstanceOf(HTMLInputElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
    expect(PublicPinInput.Root).toBe(PinInput.Root);
  });

  it('renders on the server and hydrates without ID or count mismatches', async () => {
    const markup = renderToString(<PinInputFixture defaultValue={['1', '2', '', '']} />);
    expect(markup).toContain('data-scope="pin-input"');
    expect(markup).toContain('aria-label="pin code 4 of 4"');

    const hydrationContainer = document.createElement('div');
    hydrationContainer.innerHTML = markup;
    document.body.append(hydrationContainer);
    const hydrationErrors: unknown[][] = [];
    const consoleError = vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
      hydrationErrors.push(args);
    });

    const root = hydrateRoot(
      hydrationContainer,
      <PinInputFixture defaultValue={['1', '2', '', '']} />,
    );

    await act(async () => {
      await Promise.resolve();
    });

    expect(
      hydrationErrors.some((args) =>
        args.some(
          (value) => typeof value === 'string' && value.toLowerCase().includes('hydration'),
        ),
      ),
    ).toBe(false);

    await act(async () => {
      root.unmount();
    });
    consoleError.mockRestore();
    hydrationContainer.remove();
  });

  it('throws a clear error when a styled part is rendered outside Root', () => {
    expect(() => render(<PinInput.Input index={0} />)).toThrow(
      'PinInput compound components must be used within PinInput.Root or PinInput.RootProvider.',
    );
  });
});
