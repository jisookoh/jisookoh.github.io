import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Table as PublicTable } from '@repo/ui';

import { Table } from './index';

describe('Table', () => {
  it('renders semantic table parts through the compound API', () => {
    render(
      <Table.Root maxWidth="720px" tableProps={{ 'aria-label': 'Operators' }}>
        <Table.Caption>Operator list</Table.Caption>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell icon={<span data-testid="header-icon" />}>Name</Table.HeaderCell>
            <Table.HeaderCell align="end">Amount</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell icon={<span data-testid="cell-icon" />}>Demo</Table.Cell>
            <Table.Cell align="end">100</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );

    expect(screen.getByRole('table', { name: 'Operators' })).toBeTruthy();
    expect(screen.getByText('Operator list')).toBeTruthy();
    expect(screen.getByTestId('header-icon')).toBeTruthy();
    expect(screen.getByTestId('cell-icon')).toBeTruthy();
  });

  it('supports sortable header cells without requiring table-owned state', async () => {
    const user = userEvent.setup();
    const handleSortClick = vi.fn();

    render(
      <Table.Root tableProps={{ 'aria-label': 'Sortable table' }}>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell
              sortDirection="ascending"
              sortIcon={<span aria-hidden="true">^</span>}
              onSortClick={handleSortClick}
            >
              Name
            </Table.HeaderCell>
          </Table.Row>
        </Table.Head>
      </Table.Root>,
    );

    expect(screen.getByRole('columnheader', { name: 'Name' }).getAttribute('aria-sort')).toBe(
      'ascending',
    );
    await user.click(screen.getByRole('button', { name: 'Name 정렬' }));
    expect(handleSortClick).toHaveBeenCalledTimes(1);
  });

  it('keeps span and fixed-column controls close to the affected cells', () => {
    const { container } = render(
      <Table.Root maxWidth={960} tableProps={{ 'aria-label': 'Fixed table' }}>
        <Table.Body>
          <Table.Row>
            <Table.Cell columnSpan={2}>Merged</Table.Cell>
            <Table.Cell fixed="right" fixedOffset={12}>
              Action
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );

    const root = container.querySelector('[data-scope=table]');
    const mergedCell = screen.getByText('Merged').closest('td');
    const fixedCell = screen.getByText('Action').closest('td');

    expect(root?.getAttribute('style')).toContain('--table-max-width: 960px');
    expect(mergedCell?.getAttribute('colspan')).toBe('2');
    expect(fixedCell?.getAttribute('data-fixed')).toBe('right');
    expect(fixedCell?.getAttribute('style')).toContain('--table-fixed-offset: 12px');
  });

  it('renders a default empty state spanning the given column count', () => {
    render(
      <Table.Root tableProps={{ 'aria-label': 'Empty table' }}>
        <Table.Body>
          <Table.Row>
            <Table.Empty colSpan={3} />
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );

    const emptyCell = screen.getByText('데이터가 없습니다').closest('td');
    expect(emptyCell?.getAttribute('colspan')).toBe('3');
    expect(emptyCell?.querySelector('svg')).toBeTruthy();
  });

  it('supports a custom empty-state message and icon', () => {
    render(
      <Table.Root tableProps={{ 'aria-label': 'Empty table' }}>
        <Table.Body>
          <Table.Row>
            <Table.Empty colSpan={2} icon={<span data-testid="empty-icon" />}>
              결과가 없습니다
            </Table.Empty>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );

    expect(screen.getByText('결과가 없습니다')).toBeTruthy();
    expect(screen.getByTestId('empty-icon')).toBeTruthy();
  });

  it('exports the same namespace from the public root', () => {
    expect(PublicTable.Root).toBe(Table.Root);
  });
});
