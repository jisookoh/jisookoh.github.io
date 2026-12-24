import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ChevronLeft, ChevronRight } from '../../icons';
import { Pagination, PaginationRoot, paginationRecipe } from './index';
import type { PaginationRootProps } from './index';

const paginationTypeExample: PaginationRootProps = { count: 30, defaultPage: 1 };
void paginationTypeExample;

function PaginationFixture() {
  return (
    <Pagination.Root count={30} defaultPage={1} defaultPageSize={10} aria-label="Results">
      <Pagination.PrevTrigger aria-label="previous page">
        <ChevronLeft aria-hidden />
      </Pagination.PrevTrigger>
      <Pagination.Item type="page" value={1}>
        1
      </Pagination.Item>
      <Pagination.Item type="page" value={2}>
        2
      </Pagination.Item>
      <Pagination.Item type="page" value={3}>
        3
      </Pagination.Item>
      <Pagination.NextTrigger aria-label="next page">
        <ChevronRight aria-hidden />
      </Pagination.NextTrigger>
    </Pagination.Root>
  );
}

describe('Pagination', () => {
  it('renders page navigation with selected state and keyboard activation', async () => {
    const user = userEvent.setup();
    render(<PaginationFixture />);

    const secondPage = screen.getByRole('button', { name: /page 2/i });
    expect(screen.getByRole('navigation', { name: 'Results' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /page 1/i }).hasAttribute('data-selected')).toBe(
      true,
    );

    secondPage.focus();
    await user.keyboard('{Enter}');

    expect(secondPage.hasAttribute('data-selected')).toBe(true);
    expect(secondPage.getAttribute('aria-current')).toBe('page');
  });

  it('disables unavailable boundary triggers', () => {
    render(<PaginationFixture />);

    expect(screen.getByRole('button', { name: /previous page/i }).hasAttribute('disabled')).toBe(
      true,
    );
  });

  it('reports controlled page changes without changing the selected page', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(
      <Pagination.Root count={30} page={1} pageSize={10} onPageChange={onPageChange}>
        <Pagination.Item type="page" value={1}>
          1
        </Pagination.Item>
        <Pagination.Item type="page" value={2}>
          2
        </Pagination.Item>
      </Pagination.Root>,
    );

    await user.click(screen.getByRole('button', { name: /page 2/i }));

    expect(onPageChange).toHaveBeenCalledWith(expect.objectContaining({ page: 2 }));
    expect(screen.getByRole('button', { name: /page 1/i }).hasAttribute('data-selected')).toBe(
      true,
    );
  });

  it('forwards refs and preserves recipe and consumer classes', () => {
    const rootRef = createRef<HTMLElement>();
    const expectedClass = paginationRecipe({ size: 'lg', variant: 'plain' }).root;
    render(
      <PaginationRoot
        ref={rootRef}
        count={1}
        size="lg"
        variant="plain"
        className="consumer-class"
      />,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLElement);
    expect(rootRef.current?.className).toContain(expectedClass);
    expect(rootRef.current?.className).toContain('consumer-class');
  });

  it('throws a clear error when a styled part is outside Root', () => {
    expect(() =>
      render(
        <Pagination.Item type="page" value={1}>
          1
        </Pagination.Item>,
      ),
    ).toThrow(
      'Pagination compound components must be used within Pagination.Root or Pagination.RootProvider.',
    );
  });
});
