'use client';

import type { Provider } from 'react';

import { createStrictContext } from './create-strict-context';

export interface ComponentStyleContextOptions {
  componentName: string;
  errorMessage?: string;
}

export interface ComponentStyleContext<TStyles> {
  Provider: Provider<TStyles>;
  useStyles: () => TStyles;
}

export function createComponentStyleContext<TStyles>({
  componentName,
  errorMessage,
}: ComponentStyleContextOptions): ComponentStyleContext<TStyles> {
  const context = createStrictContext<TStyles>({
    displayName: `${componentName}Styles`,
    errorMessage:
      errorMessage ??
      `${componentName} compound components must be used within ${componentName}.Root or ${componentName}.RootProvider.`,
  });

  return {
    Provider: context.Provider,
    useStyles: context.useContext,
  };
}
