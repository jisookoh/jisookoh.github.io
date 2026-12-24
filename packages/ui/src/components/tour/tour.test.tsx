import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, createRef } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { Tour as PublicTour } from '@repo/ui';

import { X } from '../../icons';
import { Tour, tourRecipe, useTour } from './index';
function Fixture({ onStatusChange }: { onStatusChange?: (d: { status: string }) => void } = {}) {
  const tour = useTour({
    steps: [
      {
        id: 'welcome',
        title: 'Welcome',
        description: 'First step',
        type: 'dialog',
        actions: [{ label: 'Next', action: 'next' }],
      },
      {
        id: 'finish',
        title: 'Finish',
        description: 'Last step',
        type: 'dialog',
        actions: [{ label: 'Done', action: 'dismiss' }],
      },
    ],
    onStatusChange,
  });
  return (
    <>
      <button type="button" onClick={() => tour.start()}>
        Start tour
      </button>
      <Tour.Root tour={tour}>
        <Tour.Portal>
          <Tour.Backdrop />
          <Tour.Positioner>
            <Tour.Content>
              <Tour.Title />
              <Tour.Description />
              <Tour.ProgressText />
              <Tour.Control>
                <Tour.Actions>
                  {(actions) =>
                    actions.map((action) => (
                      <Tour.ActionTrigger key={action.label} action={action}>
                        {action.label}
                      </Tour.ActionTrigger>
                    ))
                  }
                </Tour.Actions>
              </Tour.Control>
              <Tour.CloseTrigger aria-label="close tour">
                <X aria-hidden />
              </Tour.CloseTrigger>
            </Tour.Content>
          </Tour.Positioner>
        </Tour.Portal>
      </Tour.Root>
    </>
  );
}
describe('Tour', () => {
  it('starts, navigates by keyboard and dismisses with Escape', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    const start = screen.getByRole('button', { name: 'Start tour' });
    await user.click(start);
    const dialog = await screen.findByRole('alertdialog', { name: 'Welcome' });
    dialog.focus();
    await user.keyboard('{ArrowRight}');
    const finish = await screen.findByRole('alertdialog', { name: 'Finish' });
    finish.focus();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
    expect(finish.hidden).toBe(true);
  });
  it('reports store status and closes with its trigger', async () => {
    const user = userEvent.setup();
    const status = vi.fn();
    render(<Fixture onStatusChange={status} />);
    await user.click(screen.getByRole('button', { name: 'Start tour' }));
    await user.click(screen.getByRole('button', { name: 'close tour' }));
    expect(status).toHaveBeenCalledWith(expect.objectContaining({ status: 'dismissed' }));
  });
  it('supports ref, recipe, portal and public import', async () => {
    const ref = createRef<HTMLDivElement>();
    function Custom() {
      const store = useTour({
        steps: [{ id: 'x', title: 'X', description: 'Y', type: 'dialog' }],
        stepId: 'x',
      });
      return (
        <Tour.Root tour={store} size="sm" variant="subtle">
          <Tour.Portal>
            <Tour.Positioner>
              <Tour.Content ref={ref}>
                <Tour.Title />
                <Tour.Description />
              </Tour.Content>
            </Tour.Positioner>
          </Tour.Portal>
        </Tour.Root>
      );
    }
    render(<Custom />);
    await waitFor(() => expect(ref.current).toBeTruthy());
    expect(ref.current?.className).toContain(tourRecipe({ size: 'sm', variant: 'subtle' }).content);
    expect(PublicTour.Root).toBe(Tour.Root);
  });
  it('guards context and hydrates idle SSR markup', async () => {
    expect(() => render(<Tour.Content />)).toThrow(
      'Tour compound components must be used within Tour.Root.',
    );
    const view = <Fixture />;
    const c = document.createElement('div');
    c.innerHTML = renderToString(view);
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
});
