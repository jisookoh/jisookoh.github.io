'use client';

import { Portal as ArkPortal } from '@ark-ui/react/portal';
import type { ComponentProps } from 'react';

import { retainOverlayViewport } from './overlay-viewport';

function registerViewport(element: HTMLSpanElement | null) {
  if (element) return retainOverlayViewport(element.ownerDocument);
}

// The marker resolves the actual portal document, including custom/iframe containers.
// It does not introduce a containing block or change Ark's positioning/focus behavior.
export function Portal({ children, ...props }: ComponentProps<typeof ArkPortal>) {
  return (
    <ArkPortal {...props}>
      <span hidden ref={registerViewport} />
      {children}
    </ArkPortal>
  );
}
