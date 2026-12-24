import { cleanup, render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Dialog } from '../components/dialog';
import { Drawer } from '../components/drawer';
import { Portal } from './portal';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function mockViewport() {
  const viewport = Object.assign(new EventTarget(), {
    height: 680,
    width: 402,
    offsetTop: 0,
    offsetLeft: 0,
  });
  vi.stubGlobal('visualViewport', viewport);
  return viewport;
}

describe('shared overlay viewport', () => {
  it('shares one subscription across drawer and dialog portals and releases it after the last portal', () => {
    const viewport = mockViewport();
    const add = vi.spyOn(viewport, 'addEventListener');
    const remove = vi.spyOn(viewport, 'removeEventListener');
    const drawer = render(
      <Drawer.Portal>
        <div>Drawer layer</div>
      </Drawer.Portal>,
    );
    const dialog = render(
      <Dialog.Portal>
        <div>Dialog layer</div>
      </Dialog.Portal>,
    );
    expect(add.mock.calls.filter(([event]) => event === 'resize')).toHaveLength(1);
    expect(add.mock.calls.filter(([event]) => event === 'scroll')).toHaveLength(1);

    const style = document.documentElement.style;
    expect(style.getPropertyValue('--overlay-viewport-height')).toBe('680px');
    viewport.height = 780;
    viewport.dispatchEvent(new Event('resize'));
    viewport.offsetTop = 22;
    viewport.offsetLeft = 8;
    viewport.dispatchEvent(new Event('scroll'));
    expect(style.getPropertyValue('--overlay-viewport-height')).toBe('780px');
    expect(style.getPropertyValue('--overlay-viewport-width')).toBe('402px');
    expect(style.getPropertyValue('--overlay-viewport-top')).toBe('22px');
    expect(style.getPropertyValue('--overlay-viewport-left')).toBe('8px');

    drawer.unmount();
    expect(remove).not.toHaveBeenCalled();
    viewport.height = 680;
    viewport.dispatchEvent(new Event('resize'));
    expect(style.getPropertyValue('--overlay-viewport-height')).toBe('680px');
    dialog.unmount();
    expect(remove).toHaveBeenCalledTimes(2);
    expect(style.getPropertyValue('--overlay-viewport-height')).toBe('');
  });

  it('falls back to window dimensions and updates on rotation', () => {
    vi.stubGlobal('visualViewport', undefined);
    vi.stubGlobal('innerHeight', 680);
    vi.stubGlobal('innerWidth', 402);
    render(
      <Portal>
        <div>Layer</div>
      </Portal>,
    );
    const style = document.documentElement.style;
    expect(style.getPropertyValue('--overlay-viewport-height')).toBe('680px');
    vi.stubGlobal('innerHeight', 402);
    vi.stubGlobal('innerWidth', 680);
    window.dispatchEvent(new Event('resize'));
    expect(style.getPropertyValue('--overlay-viewport-height')).toBe('402px');
    expect(style.getPropertyValue('--overlay-viewport-width')).toBe('680px');
    expect(style.getPropertyValue('--overlay-viewport-top')).toBe('0px');
  });

  it('uses the custom portal document without changing the main document', () => {
    const iframe = document.createElement('iframe');
    document.body.append(iframe);
    const doc = iframe.contentDocument;
    const win = iframe.contentWindow;
    if (!doc || !win) throw new Error('Expected iframe document');
    const view = render(
      <Portal container={{ current: doc.body }}>
        <div>Frame layer</div>
      </Portal>,
    );
    expect(doc.body.textContent).toContain('Frame layer');
    expect(doc.documentElement.style.getPropertyValue('--overlay-viewport-height')).toBe(
      `${win.innerHeight}px`,
    );
    expect(document.documentElement.style.getPropertyValue('--overlay-viewport-height')).toBe('');
    view.unmount();
    expect(doc.documentElement.style.getPropertyValue('--overlay-viewport-height')).toBe('');
    iframe.remove();
  });

  it('preserves disabled portal rendering and restores pre-existing custom properties', () => {
    mockViewport();
    const style = document.documentElement.style;
    style.setProperty('--overlay-viewport-height', '90vh', 'important');
    const view = render(
      <Portal disabled>
        <div>Inline layer</div>
      </Portal>,
    );
    expect(view.container.textContent).toContain('Inline layer');
    expect(style.getPropertyValue('--overlay-viewport-height')).toBe('680px');
    view.unmount();
    expect(style.getPropertyValue('--overlay-viewport-height')).toBe('90vh');
    expect(style.getPropertyPriority('--overlay-viewport-height')).toBe('important');
    style.removeProperty('--overlay-viewport-height');
  });

  it('does not subscribe or mutate the document during SSR', () => {
    const viewport = mockViewport();
    const add = vi.spyOn(viewport, 'addEventListener');
    expect(
      renderToString(
        <Portal>
          <div>Server layer</div>
        </Portal>,
      ),
    ).toContain('Server layer');
    expect(add).not.toHaveBeenCalled();
    expect(document.documentElement.style.getPropertyValue('--overlay-viewport-height')).toBe('');
  });
});
