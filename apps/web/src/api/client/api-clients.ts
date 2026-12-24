'use client';

import { createBrowserApiClient, SessionExpiryController } from '@repo/api-browser';

export const purpleSessionExpiryController = new SessionExpiryController();

function getCurrentReturnTo(): string | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }

  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

/** Calls backend APIs only through Purple's same-origin BFF gateway. */
export const purpleApiClient = createBrowserApiClient({
  baseUrl: '/api/gateway',
  getReturnTo: getCurrentReturnTo,
  sessionExpiryController: purpleSessionExpiryController,
});
