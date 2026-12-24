import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { QrCode as PublicQrCode } from '@repo/ui';

import { QrCode, QrCodeRoot, qrCodeRecipe } from './index';
import type { QrCodeRootProps } from './index';

const typeExample: QrCodeRootProps = { defaultValue: 'wallet:demo', pixelSize: 4 };
void typeExample;

interface FixtureProps {
  defaultValue?: string;
  onValueChange?: QrCodeRootProps['onValueChange'];
  value?: string;
}

function Fixture({ defaultValue = 'wallet:primary', onValueChange, value }: FixtureProps = {}) {
  return (
    <QrCode.Root
      aria-label="Primary wallet QR code"
      defaultValue={value === undefined ? defaultValue : undefined}
      onValueChange={onValueChange}
      value={value}
    >
      <QrCode.Frame aria-label="Encoded wallet address" role="img">
        <QrCode.Pattern />
      </QrCode.Frame>
      <QrCode.Context>
        {(api) => (
          <>
            <output aria-label="Encoded value">{api.value}</output>
            <button type="button" onClick={() => api.setValue('wallet:secondary')}>
              Change value
            </button>
          </>
        )}
      </QrCode.Context>
      <QrCode.DownloadTrigger disabled fileName="wallet" mimeType="image/png">
        Download QR code
      </QrCode.DownloadTrigger>
    </QrCode.Root>
  );
}

describe('QrCode', () => {
  it('renders accessible SVG output and updates an uncontrolled value', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const frame = screen.getByRole('img', { name: 'Encoded wallet address' });
    expect(frame.getAttribute('data-part')).toBe('frame');
    expect(frame.querySelector('path')?.getAttribute('d')).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Change value' }));
    expect(screen.getByRole('status', { name: 'Encoded value' }).textContent).toBe(
      'wallet:secondary',
    );
    const download = screen.getByRole('button', { name: 'Download QR code' });
    expect((download as HTMLButtonElement).disabled).toBe(true);
    download.focus();
    await user.keyboard('{Enter}');
  });

  it('keeps a controlled value caller-owned', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Fixture value="wallet:controlled" onValueChange={onValueChange} />);
    await user.click(screen.getByRole('button', { name: 'Change value' }));
    expect(onValueChange).toHaveBeenCalledWith({ value: 'wallet:secondary' });
    expect(screen.getByRole('status', { name: 'Encoded value' }).textContent).toBe(
      'wallet:controlled',
    );
  });

  it('forwards SVG/root refs, variants and public import', () => {
    const rootRef = createRef<HTMLDivElement>();
    const frameRef = createRef<SVGSVGElement>();
    render(
      <QrCodeRoot ref={rootRef} defaultValue="wallet:ref" size="sm" variant="subtle">
        <QrCode.Frame ref={frameRef}>
          <QrCode.Pattern />
        </QrCode.Frame>
      </QrCodeRoot>,
    );
    expect(rootRef.current?.className).toContain(
      qrCodeRecipe({ size: 'sm', variant: 'subtle' }).root,
    );
    expect(frameRef.current).toBeInstanceOf(SVGSVGElement);
    expect(PublicQrCode.Root).toBe(QrCode.Root);
  });

  it('SSR renders and hydrates deterministic encoded paths', async () => {
    const view = <Fixture defaultValue="wallet:ssr" />;
    const container = document.createElement('div');
    container.innerHTML = renderToString(view);
    document.body.append(container);
    expect(container.querySelector('[data-part="pattern"]')?.getAttribute('d')).toBeTruthy();
    const errors: unknown[][] = [];
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, view);
    await act(async () => Promise.resolve());
    await waitFor(() =>
      expect(
        errors.some((args) =>
          args.some(
            (value) => typeof value === 'string' && value.toLowerCase().includes('hydration'),
          ),
        ),
      ).toBe(false),
    );
    await act(async () => root.unmount());
    consoleError.mockRestore();
    container.remove();
  });

  it('guards styled parts outside Root', () => {
    expect(() => render(<QrCode.Frame />)).toThrow(
      'QrCode compound components must be used within QrCode.Root or QrCode.RootProvider.',
    );
  });
});
