'use client';

import { createBrowserApiClient, SessionExpiryController } from '@repo/api-browser';

export const sessionExpiryController = new SessionExpiryController();

function getCurrentReturnTo(): string | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }

  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

/** Calls backend APIs only through Web's same-origin BFF gateway. */
export const apiClient = createBrowserApiClient({
  baseUrl: '/api/gateway',
  getReturnTo: getCurrentReturnTo,
  sessionExpiryController,
});
