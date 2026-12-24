'use client';

import { forwardRef } from 'react';

import { mergeClassNames } from '../../internal';
import * as Base from './base-qr-code';
import { QrCodeStyleProvider, useQrCodeStyles } from './qr-code.context';
import { qrCodeRecipe } from './qr-code.recipe';
import type * as Types from './qr-code.types';

export const QrCodeRoot = forwardRef<HTMLDivElement, Types.QrCodeRootProps>(function QrCodeRoot(
  { className, size, variant, ...props },
  ref,
) {
  const styles = qrCodeRecipe({ size, variant });
  return (
    <QrCodeStyleProvider value={styles}>
      <Base.BaseQrCodeRoot
        {...props}
        ref={ref}
        className={mergeClassNames(styles.root, className)}
      />
    </QrCodeStyleProvider>
  );
});
QrCodeRoot.displayName = 'QrCode.Root';

export const QrCodeRootProvider = forwardRef<HTMLDivElement, Types.QrCodeRootProviderProps>(
  function QrCodeRootProvider({ className, size, variant, ...props }, ref) {
    const styles = qrCodeRecipe({ size, variant });
    return (
      <QrCodeStyleProvider value={styles}>
        <Base.BaseQrCodeRootProvider
          {...props}
          ref={ref}
          className={mergeClassNames(styles.root, className)}
        />
      </QrCodeStyleProvider>
    );
  },
);
QrCodeRootProvider.displayName = 'QrCode.RootProvider';

export const QrCodeFrame = forwardRef<SVGSVGElement, Types.QrCodeFrameProps>(function QrCodeFrame(
  { className, ...props },
  ref,
) {
  const styles = useQrCodeStyles();
  return (
    <Base.BaseQrCodeFrame
      {...props}
      ref={ref}
      className={mergeClassNames(styles.frame, className)}
    />
  );
});
QrCodeFrame.displayName = 'QrCode.Frame';

export const QrCodePattern = forwardRef<SVGPathElement, Types.QrCodePatternProps>(
  function QrCodePattern({ className, ...props }, ref) {
    const styles = useQrCodeStyles();
    return (
      <Base.BaseQrCodePattern
        {...props}
        ref={ref}
        className={mergeClassNames(styles.pattern, className)}
      />
    );
  },
);
QrCodePattern.displayName = 'QrCode.Pattern';

export const QrCodeOverlay = forwardRef<HTMLDivElement, Types.QrCodeOverlayProps>(
  function QrCodeOverlay({ className, ...props }, ref) {
    const styles = useQrCodeStyles();
    return (
      <Base.BaseQrCodeOverlay
        {...props}
        ref={ref}
        className={mergeClassNames(styles.overlay, className)}
      />
    );
  },
);
QrCodeOverlay.displayName = 'QrCode.Overlay';

export const QrCodeDownloadTrigger = forwardRef<
  HTMLButtonElement,
  Types.QrCodeDownloadTriggerProps
>(function QrCodeDownloadTrigger({ className, ...props }, ref) {
  const styles = useQrCodeStyles();
  return (
    <Base.BaseQrCodeDownloadTrigger
      {...props}
      ref={ref}
      className={mergeClassNames(styles.downloadTrigger, className)}
    />
  );
});
QrCodeDownloadTrigger.displayName = 'QrCode.DownloadTrigger';

export const QrCodeContext = Base.BaseQrCodeContext;

export const QrCode = {
  Context: QrCodeContext,
  DownloadTrigger: QrCodeDownloadTrigger,
  Frame: QrCodeFrame,
  Overlay: QrCodeOverlay,
  Pattern: QrCodePattern,
  Root: QrCodeRoot,
  RootProvider: QrCodeRootProvider,
} as const;
