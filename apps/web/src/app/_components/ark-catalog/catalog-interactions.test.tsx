// @vitest-environment jsdom
import './test-setup';

import { renderToString } from 'react-dom/server';
import { NextIntlClientProvider } from 'next-intl';
import home from '../../../../messages/home/ko.json';
import detail from '../../../../messages/detail/ko.json';
import { createRef, Suspense } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import { CatalogHero } from './catalog-hero';
import { buildDetailPanelData } from './detail-panel-data';
import { DetailPanels } from './detail-panels';
import { dictionary, loadCatalog } from './dictionary';
import { getExample } from './example-components';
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
    <NextIntlClientProvider locale="ko" messages={{ page: home.client }}>
      <CatalogHero
        art={null}
        inputRef={createRef()}
        onSearch={onSearch}
        query=""
        onSubmit={vi.fn()}
      />
    </NextIntlClientProvider>,
  );
  screen.getByRole('button', { name: '더보기 +' }).focus();
  await user.keyboard('{Enter}');
  await user.click(await screen.findByRole('button', { name: 'OTP' }));
  expect(onSearch).toHaveBeenCalledWith('OTP');
});

it.each(['ko', 'en', 'zh'] as const)('only sends the default description in %s', async (locale) => {
  const entry = (await loadCatalog(locale)).find((item) => item.id === 'accordion');
  if (!entry) throw new Error('Missing accordion');
  const description = entry.examples[0].description;
  expect(description).toContain('defaultValue');
  expect(entry.examples.slice(1).every((item) => item.description === '')).toBe(true);
  if (locale === 'ko') expect(description).toMatch(/[가-힣]/);
  if (locale === 'zh') expect(description).toMatch(/[一-龥]/);
  const html = renderToString(
    <NextIntlClientProvider locale={locale} messages={{ page: detail.client }}>
      <ExampleCard defaultSchema={buildDetailPanelData(entry).schema} entry={entry} />
    </NextIntlClientProvider>,
  );
  expect(new DOMParser().parseFromString(html, 'text/html').querySelector('p')?.textContent).toBe(
    description,
  );
});

it.each([
  ['ko', '성공', '성공, 오류, 경고'],
  ['en', 'Success', 'You can create different types of toasts'],
  ['zh', '成功', '创建成功、错误'],
])(
  'loads the selected demo and its description together in %s',
  async (locale, label, description) => {
    const { Demo, Description } = getExample('toast/types', locale);
    render(
      <Suspense fallback={null}>
        <p>
          <Description id="toast" />
        </p>
        <Demo />
      </Suspense>,
    );
    expect(await screen.findByRole('button', { name: label }, { timeout: 4000 })).toBeTruthy();
    expect(screen.getByText(description, { exact: false })).toBeTruthy();
  },
);

it('applies shared options, hash navigation and reset without fetching React code for Vue', async () => {
  const entry = dictionary.find((item) => item.id === 'button');
  if (!entry) throw new Error('Missing button');
  const fetchSource = vi
    .spyOn(globalThis, 'fetch')
    .mockRejectedValue(new Error('Unexpected fetch'));
  localStorage.setItem('catalog-framework', 'Vue');
  history.replaceState(null, '', '#label=First');
  const user = userEvent.setup();
  render(
    <NextIntlClientProvider locale="ko" messages={{ page: detail.client }}>
      <ExampleCard defaultSchema={buildDetailPanelData(entry).schema} entry={entry} />
    </NextIntlClientProvider>,
  );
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
  render(<DetailPanels labels={detail.server} data={data} locale="ko" />);
  await user.click(screen.getByRole('tab', { name: '키보드 & 접근성' }));
  expect(await screen.findByRole('heading', { name: '키보드 조작' })).toBeTruthy();
  expect(screen.getByText(`role: ${data.a11y.role}`)).toBeTruthy();
});
