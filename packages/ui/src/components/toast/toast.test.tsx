import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Toast as PublicToast } from '@repo/ui';

import { CircleCheck, X } from '../../icons';
import { Toast, createToaster, toastRecipe, type CreateToasterReturn } from './index';
function View({
  toaster,
  portal,
}: {
  toaster: CreateToasterReturn;
  portal?: React.RefObject<HTMLElement | null>;
}) {
  return (
    <Toast.Portal container={portal}>
      <Toast.Toaster toaster={toaster}>
        {(item) => (
          <Toast.Root>
            <Toast.StatusIcon aria-hidden="true">
              <CircleCheck aria-hidden />
            </Toast.StatusIcon>
            <Toast.Title>{item.title}</Toast.Title>
            <Toast.Description>{item.description}</Toast.Description>
            {item.action && <Toast.ActionTrigger>{item.action.label}</Toast.ActionTrigger>}
            <Toast.CloseTrigger aria-label="Close notification">
              <X aria-hidden />
            </Toast.CloseTrigger>
          </Toast.Root>
        )}
      </Toast.Toaster>
    </Toast.Portal>
  );
}
describe('Toast', () => {
  it('creates an accessible toast, runs action and closes', async () => {
    const action = vi.fn();
    const toaster = createToaster({ duration: Infinity, placement: 'bottom-end' });
    render(<View toaster={toaster} />);
    act(() => {
      toaster.create({
        title: 'Saved',
        description: 'Wallet updated',
        type: 'success',
        closable: true,
        action: { label: 'Undo', onClick: action },
      });
    });
    expect(await screen.findByText('Saved')).toBeTruthy();
    const toastRoot = screen.getByText('Wallet updated').closest('[data-part=root]');
    expect(toastRoot?.getAttribute('data-type')).toBe('success');
    expect(toastRoot?.querySelector('[data-part="status-icon"]')).toBeTruthy();
    fireEvent.click(screen.getByText('Undo'));
    expect(action).toHaveBeenCalled();
    const closeTrigger = document.querySelector<HTMLButtonElement>('[data-part="close-trigger"]');
    if (!closeTrigger) throw new Error('Expected Toast.CloseTrigger to render.');
    expect(closeTrigger.getAttribute('aria-label')).toBe('Close notification');
    fireEvent.click(closeTrigger);
    await waitFor(() => expect(toastRoot?.getAttribute('data-state')).toBe('closed'));
  });
  it('pauses and resumes its timer through the store', () => {
    const toaster = createToaster({ duration: 1000 });
    const id = toaster.create({ title: 'Timer' });
    expect(() => {
      toaster.pause(id);
      toaster.resume(id);
    }).not.toThrow();
    toaster.dismiss(id);
  });

  it('supports overlapped stack expansion on hover', async () => {
    const toaster = createToaster({
      duration: Infinity,
      gap: 24,
      overlap: true,
      placement: 'bottom-end',
    });
    render(<View toaster={toaster} />);
    act(() => {
      toaster.create({ title: 'Scheduled for tomorrow' });
      toaster.create({ title: 'Scheduled for tomorrow' });
    });

    expect(await screen.findAllByText('Scheduled for tomorrow')).toHaveLength(2);
    const group = document.querySelector<HTMLElement>('[data-scope="toast"][data-part="group"]');
    if (!group) throw new Error('Expected Toast.Toaster group to render.');

    let roots = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scope="toast"][data-part="root"]'),
    );
    expect(roots.some((root) => root.hasAttribute('data-overlap'))).toBe(true);

    fireEvent.mouseEnter(group);

    await waitFor(() => {
      roots = Array.from(
        document.querySelectorAll<HTMLElement>('[data-scope="toast"][data-part="root"]'),
      );
      expect(roots.every((root) => root.hasAttribute('data-stack'))).toBe(true);
    });
  });

  it('supports custom portal, ref, recipe, variant and public import', async () => {
    const toaster = createToaster({ duration: Infinity });
    const portal = document.createElement('div');
    document.body.append(portal);
    const ref = createRef<HTMLDivElement>();
    render(
      <Toast.Portal container={{ current: portal }}>
        <Toast.Toaster ref={ref} toaster={toaster} size="sm" variant="subtle">
          {(item) => (
            <Toast.Root>
              <Toast.Title>{item.title}</Toast.Title>
            </Toast.Root>
          )}
        </Toast.Toaster>
      </Toast.Portal>,
    );
    act(() => {
      toaster.create({ title: 'Portal toast' });
    });
    await waitFor(() => expect(portal.textContent).toContain('Portal toast'));
    expect(ref.current?.className).toContain(
      toastRecipe({ size: 'sm', variant: 'subtle' }).toaster,
    );
    expect(PublicToast.Root).toBe(Toast.Root);
    expect(PublicToast.StatusIcon).toBe(Toast.StatusIcon);
    portal.remove();
  });
  it('renders an empty live region on SSR and hydrates deterministically', async () => {
    const toaster = createToaster({});
    const view = <View toaster={toaster} />;
    const html = renderToString(view);
    const c = document.createElement('div');
    c.innerHTML = html;
    document.body.append(c);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const root = hydrateRoot(c, view);
    await act(async () => Promise.resolve());
    expect(
      spy.mock.calls
        .flat()
        .some((v) => typeof v === 'string' && v.toLowerCase().includes('hydration')),
    ).toBe(false);
    await act(async () => root.unmount());
    spy.mockRestore();
    c.remove();
  });
  it('guards toast parts outside Toaster', () => {
    expect(() => render(<Toast.Root />)).toThrow(
      'Toast compound components must be rendered inside Toast.Toaster.',
    );
  });
});
