'use client';

import { SessionExpiryController, type SessionExpiryContext } from '@repo/api-browser';
import { QueryClientProvider } from '@tanstack/react-query';
import { useState, type PropsWithChildren } from 'react';

import {
  createAppQueryClient,
  type AppQueryErrorContext,
  type CreateAppQueryClientOptions,
} from '../query-client';
import { SessionExpiryBridge } from './session-expiry-bridge';

export interface AppQueryProviderProps extends PropsWithChildren {
  readonly sessionExpiryController: SessionExpiryController;
  readonly loginPath: string;
  readonly getReturnTo?: () => string | undefined;
  readonly onError?: (context: AppQueryErrorContext) => void | Promise<void>;
  readonly onSessionExpired?: (context: SessionExpiryContext) => void | Promise<void>;
  readonly queryClientOptions?: Omit<CreateAppQueryClientOptions, 'onError' | 'onSessionExpired'>;
  readonly redirect?: (href: string) => void;
}

/**
 * 앱 루트에 한 번 설치한다. QueryClient와 session-expired cache/redirect 흐름을 연결한다.
 */
export function AppQueryProvider({
  children,
  sessionExpiryController,
  loginPath,
  getReturnTo,
  onError,
  onSessionExpired,
  queryClientOptions,
  redirect,
}: AppQueryProviderProps) {
  const [queryClient] = useState(() =>
    createAppQueryClient({
      ...queryClientOptions,
      ...(onError === undefined ? {} : { onError }),
      onSessionExpired: (context) => sessionExpiryController.expire(context),
    }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <SessionExpiryBridge
        controller={sessionExpiryController}
        loginPath={loginPath}
        {...(getReturnTo === undefined ? {} : { getReturnTo })}
        {...(onSessionExpired === undefined ? {} : { onSessionExpired })}
        {...(redirect === undefined ? {} : { redirect })}
      />
      {children}
    </QueryClientProvider>
  );
}
