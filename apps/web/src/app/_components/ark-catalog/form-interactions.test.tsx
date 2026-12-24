// @vitest-environment jsdom
import './test-setup';

import { act } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { appToast, getToastGroups } from '../app-toast-store';
import { GroupWithForm } from './examples/checkbox/group-with-form';
import { RehydrateValue } from './examples/combobox/rehydrate-value';
import { Controls } from './examples/editable/controls';
import { Controlled } from './examples/select/controlled';
import { Multiple } from './examples/select/multiple';

afterEach(async () => {
  appToast.remove();
  await Promise.resolve();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('catalog form interactions', () => {
  it('keeps a controlled select in sync after choosing and clearing a value', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    const trigger = screen.getByRole('combobox', { name: '프레임워크' });

    await user.click(trigger);
    await user.click(await screen.findByRole('option', { name: 'Vue' }));
    await waitFor(() => expect(trigger.textContent).toBe('Vue'));

    await user.click(screen.getByRole('button', { name: 'Clear value' }));
    await waitFor(() => expect(trigger.textContent).toBe('프레임워크 선택'));
  });

  it('retains multiple selected values and refuses a disabled option', async () => {
    const user = userEvent.setup();
    const { container } = render(<Multiple />);
    const trigger = screen.getByRole('combobox', { name: '프레임워크' });
    await user.click(trigger);
    await user.click(await screen.findByRole('option', { name: 'React' }));
    await user.click(screen.getByRole('option', { name: 'Vue' }));
    await user.click(screen.getByRole('option', { name: 'Svelte' }));

    await waitFor(() => {
      const select = container.querySelector('select');
      expect(Array.from(select?.selectedOptions ?? [], (option) => option.value)).toEqual([
        'react',
        'vue',
      ]);
    });
    expect(screen.getByRole('option', { name: 'Svelte' }).getAttribute('aria-disabled')).toBe(
      'true',
    );
    expect(trigger.textContent).toContain('React');
    expect(trigger.textContent).toContain('Vue');
  });

  it('rehydrates a selected item and asynchronously searches without external requests', async () => {
    const fetch = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(new Error('Unexpected external request'));
    const user = userEvent.setup({ delay: 20 });
    render(<RehydrateValue />);
    const input = screen.getByRole<HTMLInputElement>('combobox', {
      name: '스타워즈 등장인물 검색',
    });

    await waitFor(() => expect(input.value).toBe('C-3PO'));
    const inputEvents: string[] = [];
    input.addEventListener('input', () => inputEvents.push(input.value));
    await user.clear(input);
    await user.type(input, 'Luke');
    expect(input.value, JSON.stringify(inputEvents)).toBe('Luke');
    await user.click(await screen.findByRole('option', { name: /^Luke Skywalker/ }));

    await waitFor(() => expect(input.value).toBe('Luke Skywalker'));
    expect(fetch).not.toHaveBeenCalled();
  });

  it('releases pending asynchronous search work when its demo unmounts', async () => {
    const clearTimeout = vi.spyOn(globalThis, 'clearTimeout');
    const user = userEvent.setup({ delay: 20 });
    const { unmount } = render(<RehydrateValue />);
    await user.type(screen.getByRole('combobox', { name: '스타워즈 등장인물 검색' }), 'Luke');
    const clearedDuringInput = clearTimeout.mock.calls.length;

    await act(async () => unmount());

    expect(clearTimeout.mock.calls.length).toBeGreaterThan(clearedDuringInput);
  });

  it('commits an edited value and restores that value when a later edit is canceled', async () => {
    const user = userEvent.setup();
    render(<Controls />);

    await user.click(screen.getByRole('button', { name: 'edit' }));
    let input = screen.getByRole<HTMLInputElement>('textbox');
    await user.clear(input);
    await user.type(input, 'Saved project name');
    await user.click(screen.getByRole('button', { name: 'submit' }));
    expect(screen.getByText('Saved project name')).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'edit' }));
    input = screen.getByRole<HTMLInputElement>('textbox');
    await user.clear(input);
    await user.type(input, 'Discard this draft');
    await user.click(screen.getByRole('button', { name: 'cancel' }));

    expect(screen.getByText('Saved project name')).toBeTruthy();
    expect(screen.queryByText('Discard this draft')).toBeNull();
  });

  it('submits the actual checkbox group values to the visible toast feedback store', async () => {
    const user = userEvent.setup();
    render(<GroupWithForm />);
    await user.click(screen.getByRole('checkbox', { name: 'Vue' }));
    await user.click(screen.getByRole('checkbox', { name: 'React' }));
    await user.click(screen.getByRole('button', { name: '제출' }));

    const toasts = getToastGroups().flatMap((entry) => entry.toaster.getVisibleToasts());
    expect(toasts).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          title: '체크박스 그룹 동작 확인',
          description: '선택한 값: vue',
          type: 'success',
        }),
      ]),
    );
  });
});
