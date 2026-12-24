'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ChevronLeftIcon, ChevronRightIcon } from '@repo/ui/icons';
import { Pagination } from '@repo/ui/pagination';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
  count = 50,
}: ExampleOptions = {}) {
  return (
    <Pagination.Root
      size={size}
      variant={variant === 'plain' ? 'plain' : 'outline'}
      count={count}
      pageSize={10}
      siblingCount={1}
    >
      <Pagination.PrevTrigger aria-label="이전 페이지">
        <ChevronLeftIcon />
      </Pagination.PrevTrigger>
      <Pagination.Context>
        {(pagination) =>
          pagination.pages.map((page, index) =>
            page.type === 'page' ? (
              <Pagination.Item key={index} {...page}>
                {page.value}
              </Pagination.Item>
            ) : (
              <Pagination.Ellipsis key={index} index={index}>
                &#8230;
              </Pagination.Ellipsis>
            ),
          )
        }
      </Pagination.Context>
      <Pagination.NextTrigger aria-label="다음 페이지">
        <ChevronRightIcon />
      </Pagination.NextTrigger>
    </Pagination.Root>
  );
}
