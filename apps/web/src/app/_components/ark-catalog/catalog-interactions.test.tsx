// @vitest-environment jsdom
import './test-setup';

import { renderToString } from 'react-dom/server';
import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { CatalogHero } from './catalog-hero';
import { buildDetailPanelData } from './detail-panel-data';
import { DetailPanels } from './detail-panels';
import { dictionary } from './dictionary';
import { ExampleCard } from './example-card';

afterEach(() => {
  history.replaceState(null, '', '/');
  localStorage.clear();
  vi.restoreAllMocks();
});

it('opens suggestions from the keyboard on the first request', async () => {
  const user = userEvent.setup();
  const onSearch = vi.fn();
  render(
    <CatalogHero
      art={null}
      inputRef={createRef()}
      onSearch={onSearch}
      query=""
      onSubmit={vi.fn()}
    />,
  );
  screen.getByRole('button', { name: '더보기 +' }).focus();
  await user.keyboard('{Enter}');
  await user.click(await screen.findByRole('button', { name: 'OTP' }));
  expect(onSearch).toHaveBeenCalledWith('OTP');
});

it('includes the default example description in the initial HTML', () => {
  const entry = dictionary.find((item) => item.id === 'accordion');
  const description = entry?.examples[0]?.description;
  if (!entry || !description) throw new Error('Missing accordion description');
  const html = renderToString(<ExampleCard entry={entry} />);
  expect(
    new DOMParser().parseFromString(html, 'text/html').querySelector('p[lang="en"]')?.textContent,
  ).toBe(description);
});

it('applies shared options, hash navigation and reset without fetching React code for Vue', async () => {
  const entry = dictionary.find((item) => item.id === 'button');
  if (!entry) throw new Error('Missing button');
  const fetchSource = vi
    .spyOn(globalThis, 'fetch')
    .mockRejectedValue(new Error('Unexpected fetch'));
  localStorage.setItem('catalog-framework', 'Vue');
  history.replaceState(null, '', '#label=First');
  const user = userEvent.setup();
  render(<ExampleCard entry={entry} />);
  expect(await screen.findByRole('button', { name: 'First' }, { timeout: 4000 })).toBeTruthy();
  window.location.hash = 'label=Second';
  expect(await screen.findByRole('button', { name: 'Second' })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: '초기화' }));
  expect(await screen.findByRole('button', { name: '저장하기' })).toBeTruthy();
  expect(window.location.hash).toBe('');
  expect(fetchSource).not.toHaveBeenCalled();
});

it('opens the keyboard and accessibility guide on demand', async () => {
  const entry = dictionary.find((item) => item.id === 'button');
  if (!entry) throw new Error('Missing button');
  const data = buildDetailPanelData(entry);
  const user = userEvent.setup();
  render(<DetailPanels data={data} locale="ko" />);
  await user.click(screen.getByRole('tab', { name: '키보드 & 접근성' }));
  expect(await screen.findByRole('heading', { name: '키보드 조작' })).toBeTruthy();
  expect(screen.getByText(`role: ${data.a11y.role}`)).toBeTruthy();
});
