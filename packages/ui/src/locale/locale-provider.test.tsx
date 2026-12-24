import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Table } from '../components/table';
import { UiLocaleProvider, type UiTranslations } from './index';

const english: UiTranslations = {
  tableEmpty: 'No data available',
  tableSort: 'Sort',
  tableSortBy: (column) => `Sort by ${column}`,
};
const chinese: UiTranslations = {
  tableEmpty: '暂无数据',
  tableSort: '排序',
  tableSortBy: (column) => `按${column}排序`,
};

function Example({ translations }: { translations: UiTranslations }) {
  return (
    <UiLocaleProvider locale="zh-Hans" translations={translations}>
      <Table.Root>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell onSortClick={() => undefined}>Balance</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Empty colSpan={1} />
          </Table.Row>
        </Table.Body>
      </Table.Root>
    </UiLocaleProvider>
  );
}

describe('UI translation defaults', () => {
  it('updates empty states and accessible sort names after a language change', () => {
    const view = render(<Example translations={english} />);
    expect(screen.getByRole('button', { name: 'Sort by Balance' })).toBeTruthy();
    expect(screen.getByText('No data available')).toBeTruthy();
    view.rerender(<Example translations={chinese} />);
    expect(screen.getByRole('button', { name: '按Balance排序' })).toBeTruthy();
    expect(screen.getByText('暂无数据')).toBeTruthy();
  });

  it('preserves labels and empty content supplied by callers', () => {
    render(
      <UiLocaleProvider locale="zh-Hans" translations={chinese}>
        <Table.Root>
          <Table.Head>
            <Table.Row>
              <Table.HeaderCell sortLabel="Custom sort" onSortClick={() => undefined}>
                Balance
              </Table.HeaderCell>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            <Table.Row>
              <Table.Empty colSpan={1}>Custom empty</Table.Empty>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </UiLocaleProvider>,
    );
    expect(screen.getByRole('button', { name: 'Custom sort' })).toBeTruthy();
    expect(screen.getByText('Custom empty')).toBeTruthy();
  });
});
