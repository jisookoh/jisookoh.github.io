'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { ChevronLeftIcon, ChevronRightIcon } from '@repo/ui/icons';
import { Pagination } from '@repo/ui/pagination';
import styles from '../../styles/pagination';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
export const Link = () => (
  <Pagination.Root
    count={100}
    pageSize={10}
    siblingCount={2}
    type="link"
    getPageUrl={({ page }) => `?page=${page}#pagination`}
    onPageChange={({ page }) => {
      const url = new URL(window.location.href);
      url.searchParams.set('page', String(page));
      window.history.replaceState(null, '', url);
      showInteractionResult('Pagination', `Navigated to page ${page}.`);
    }}
    onClick={(event) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a');
      if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey)
        event.preventDefault();
    }}
  >
    <div className={styles.Controls}>
      <Pagination.PrevTrigger>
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
      <Pagination.NextTrigger>
        <ChevronRightIcon />
      </Pagination.NextTrigger>
    </div>
  </Pagination.Root>
);
