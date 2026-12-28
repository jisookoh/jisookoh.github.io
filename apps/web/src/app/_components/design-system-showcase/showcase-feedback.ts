'use client';

import { appToast } from '../app-toast-provider';

export function showInteractionResult(component: string, result: string) {
  appToast.success({
    closable: true,
    description: result,
    title: component,
  });
}
