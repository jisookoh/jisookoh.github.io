'use client';

import { SessionExpiryController, type SessionExpiryContext } from '@repo/api-browser';
import { isSafeReturnTo } from '@repo/api-core';
import { useQueryClient, type QueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

export interface SessionExpiryBridgeProps {
  readonly controller: SessionExpiryController;
  readonly loginPath: string;
  readonly getReturnTo?: () => string | undefined;
  readonly onSessionExpired?: (context: SessionExpiryContext) => void | Promise<void>;
  readonly redirect?: (href: string) => void;
}

function defaultReturnTo(): string | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }
  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

function defaultRedirect(href: string): void {
  window.location.assign(href);
}

export async function clearQueryClientForSessionExpiry(
  queryClient: Pick<QueryClient, 'cancelQueries' | 'clear'>,
): Promise<void> {
  await queryClient.cancelQueries();
  queryClient.clear();
}

export function buildLoginRedirect(loginPath: string, returnTo: string | undefined): string {
  if (!isSafeReturnTo(loginPath)) {
    throw new Error('loginPath는 같은 origin의 안전한 상대 경로여야 합니다.');
  }

  if (!returnTo || !isSafeReturnTo(returnTo) || isLoginDestination(loginPath, returnTo)) {
    return loginPath;
  }

  const separator = loginPath.includes('?') ? '&' : '?';
  return `${loginPath}${separator}returnTo=${encodeURIComponent(returnTo)}`;
}

function isLoginDestination(loginPath: string, returnTo: string): boolean {
  const loginPathname = new URL(loginPath, 'https://local.invalid').pathname;
  const returnPathname = new URL(returnTo, 'https://local.invalid').pathname;
  return loginPathname === returnPathname;
}

export function SessionExpiryBridge({
  controller,
  loginPath,
  getReturnTo = defaultReturnTo,
  onSessionExpired,
  redirect = defaultRedirect,
}: SessionExpiryBridgeProps): null {
  const queryClient = useQueryClient();

  useEffect(() => {
    let active = true;
    const unsubscribe = controller.subscribe(async (context) => {
      if (!active) return;
      const returnTo = context.returnTo ?? getReturnTo();
      const target = buildLoginRedirect(loginPath, returnTo);

      try {
        await queryClient.cancelQueries();
        if (!active) return;
        queryClient.clear();
        await onSessionExpired?.(context);
      } finally {
        if (active) redirect(target);
      }
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, [controller, getReturnTo, loginPath, onSessionExpired, queryClient, redirect]);

  return null;
}
