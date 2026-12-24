import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import { ImageCropper as PublicImageCropper } from '@repo/ui';

import { ImageCropper, ImageCropperRoot, imageCropperRecipe } from './index';
import type { ImageCropperRootProps } from './index';

const initialCrop = { height: 160, width: 200, x: 40, y: 30 };
const typeExample: ImageCropperRootProps = {
  defaultRotation: 0,
  defaultZoom: 1,
  initialCrop,
  zoom: 2,
};
void typeExample;

function createRect(width: number, height: number): DOMRect {
  return {
    bottom: height,
    height,
    left: 0,
    right: width,
    top: 0,
    width,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  };
}

function prepareViewport(node: HTMLDivElement | null) {
  if (!node) return;
  node.getBoundingClientRect = () => createRect(400, 300);
}

function prepareImage(node: HTMLImageElement | null) {
  if (!node) return;
  Object.defineProperties(node, {
    complete: { configurable: true, value: true },
    naturalHeight: { configurable: true, value: 600 },
    naturalWidth: { configurable: true, value: 800 },
  });
}

interface FixtureProps {
  fixedCropArea?: boolean;
  onCropChange?: ImageCropperRootProps['onCropChange'];
  onZoomChange?: ImageCropperRootProps['onZoomChange'];
  zoom?: number;
}

function Fixture({ fixedCropArea, onCropChange, onZoomChange, zoom }: FixtureProps = {}) {
  return (
    <ImageCropper.Root
      initialCrop={initialCrop}
      {...(fixedCropArea === undefined ? {} : { fixedCropArea })}
      {...(onCropChange === undefined ? {} : { onCropChange })}
      {...(onZoomChange === undefined ? {} : { onZoomChange })}
      {...(zoom === undefined ? { defaultZoom: 1 } : { zoom })}
    >
      <ImageCropper.Viewport ref={prepareViewport}>
        <ImageCropper.Image ref={prepareImage} src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" />
        <ImageCropper.Grid axis="horizontal" />
        <ImageCropper.Grid axis="vertical" />
        <ImageCropper.Selection>
          {(['n', 'e', 's', 'w', 'ne', 'se', 'sw', 'nw'] as const).map((position) => (
            <ImageCropper.Handle key={position} position={position} />
          ))}
        </ImageCropper.Selection>
      </ImageCropper.Viewport>
      <ImageCropper.Context>
        {(api) => <output aria-label="Zoom value">{api.zoom}</output>}
      </ImageCropper.Context>
    </ImageCropper.Root>
  );
}

describe('ImageCropper', () => {
  it('measures the image and supports keyboard crop nudge/resize/zoom', async () => {
    const user = userEvent.setup();
    const onCropChange = vi.fn();
    const onZoomChange = vi.fn();
    render(<Fixture onCropChange={onCropChange} onZoomChange={onZoomChange} />);
    const image = document.querySelector('[data-part="image"]') as HTMLImageElement;
    fireEvent.load(image);
    const selection = await screen.findByRole('slider');
    await waitFor(() => expect(selection.hasAttribute('data-measured')).toBe(true));
    onCropChange.mockClear();
    selection.focus();
    await user.keyboard('{ArrowRight}');
    await waitFor(() => expect(onCropChange).toHaveBeenCalled());
    await user.keyboard('{Alt>}{ArrowDown}{/Alt}');
    expect(onCropChange.mock.calls.length).toBeGreaterThan(1);
    await user.keyboard('+');
    expect(onZoomChange).toHaveBeenCalled();
    expect(selection.getAttribute('aria-valuetext')).toBeTruthy();
  });

  it('reports zoom changes, accepts external zoom updates and disables a fixed crop area', async () => {
    const user = userEvent.setup();
    const onZoomChange = vi.fn();
    const { rerender, unmount } = render(<Fixture onZoomChange={onZoomChange} zoom={2} />);
    const image = document.querySelector('[data-part="image"]') as HTMLImageElement;
    fireEvent.load(image);
    const selection = await screen.findByRole('slider');
    selection.focus();
    await user.keyboard('+');
    expect(onZoomChange).toHaveBeenCalled();
    rerender(<Fixture onZoomChange={onZoomChange} zoom={2.4} />);
    await waitFor(() =>
      expect(screen.getByRole('status', { name: 'Zoom value' }).textContent).toBe('2.4'),
    );
    unmount();
    render(<Fixture fixedCropArea />);
    const fixedSelection = document.querySelector('[data-part="selection"]') as HTMLElement;
    expect(fixedSelection.hasAttribute('data-disabled')).toBe(true);
    expect(fixedSelection.getAttribute('tabindex')).toBe('0');
  });

  it('forwards refs, recipe variants and public import', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ImageCropperRoot
        ref={ref}
        className="consumer"
        initialCrop={initialCrop}
        size="sm"
        variant="subtle"
      />,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.className).toContain(
      imageCropperRecipe({ size: 'sm', variant: 'subtle' }).root,
    );
    expect(ref.current?.className).toContain('consumer');
    expect(PublicImageCropper.Root).toBe(ImageCropper.Root);
  });

  it('SSR renders a loading cropper and hydrates before image measurement', async () => {
    const view = <Fixture />;
    const container = document.createElement('div');
    container.innerHTML = renderToString(view);
    document.body.append(container);
    expect(container.querySelector('[data-part="root"]')?.getAttribute('aria-busy')).toBe('true');
    const errors: unknown[][] = [];
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation((...args: unknown[]) => errors.push(args));
    const root = hydrateRoot(container, view);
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

  it('guards styled parts outside Root', () => {
    expect(() => render(<ImageCropper.Viewport />)).toThrow(
      'ImageCropper compound components must be used within ImageCropper.Root or ImageCropper.RootProvider.',
    );
  });
});
